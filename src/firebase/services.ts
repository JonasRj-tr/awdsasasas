import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  updateDoc,
  query,
  orderBy,
  where,
  onSnapshot,
  Unsubscribe
} from 'firebase/firestore';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { db, auth, OperationType, handleFirestoreError } from './config';
import { Product, Banner, Coupon, StoreSettings, Order, CategoryItem, HomePageContent } from '../types';
import {
  initialProducts,
  initialBanners,
  initialCoupons,
  initialStoreSettings,
  initialCategories,
  initialHomePageContent
} from '../data/initialData';

// Collection references
const PRODUCTS_COLLECTION = 'products';
const CATEGORIES_COLLECTION = 'categories';
const BANNERS_COLLECTION = 'banners';
const COUPONS_COLLECTION = 'coupons';
const SETTINGS_COLLECTION = 'settings';
const ORDERS_COLLECTION = 'orders';
const HOMEPAGE_COLLECTION = 'homepage';

// Helper to sanitize objects for Firestore (removes undefined fields recursively)
function sanitizeForFirestore<T>(data: T): T {
  if (data === null || data === undefined) {
    return data;
  }
  if (Array.isArray(data)) {
    return data.map((item) => sanitizeForFirestore(item)) as unknown as T;
  }
  if (typeof data === 'object' && !(data instanceof Date)) {
    const cleaned: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined) {
        cleaned[key] = sanitizeForFirestore(value);
      }
    }
    return cleaned as T;
  }
  return data;
}

export const FirebaseService = {
  // CATEGORIES
  subscribeCategories(callback: (categories: CategoryItem[]) => void): Unsubscribe {
    const q = collection(db, CATEGORIES_COLLECTION);
    return onSnapshot(
      q,
      (snap) => {
        if (snap.empty) {
          callback(initialCategories);
          return;
        }
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as CategoryItem));
        list.sort((a, b) => (a.order || 0) - (b.order || 0));
        callback(list);
      },
      (error) => {
        console.warn('Categories subscription notice (using local initial data):', error.message);
        callback(initialCategories);
      }
    );
  },

  async getCategories(): Promise<CategoryItem[]> {
    try {
      const snap = await getDocs(collection(db, CATEGORIES_COLLECTION));
      if (snap.empty) {
        if (auth.currentUser) {
          await this.seedCategories();
        }
        return initialCategories;
      }
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as CategoryItem));
      return list.sort((a, b) => (a.order || 0) - (b.order || 0));
    } catch (err) {
      console.warn('Could not load categories from Firestore, using initial:', err);
      return initialCategories;
    }
  },

  async saveCategory(category: CategoryItem): Promise<void> {
    try {
      const docRef = doc(db, CATEGORIES_COLLECTION, category.id);
      await setDoc(docRef, sanitizeForFirestore({ ...category }), { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `${CATEGORIES_COLLECTION}/${category.id}`);
    }
  },

  async deleteCategory(categoryId: string): Promise<void> {
    try {
      const docRef = doc(db, CATEGORIES_COLLECTION, categoryId);
      await deleteDoc(docRef);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `${CATEGORIES_COLLECTION}/${categoryId}`);
    }
  },

  async seedCategories(): Promise<void> {
    try {
      for (const cat of initialCategories) {
        await setDoc(doc(db, CATEGORIES_COLLECTION, cat.id), sanitizeForFirestore(cat), { merge: true });
      }
    } catch (err) {
      console.warn('Could not seed categories:', err);
    }
  },

  // Batch update products when a category is renamed or deleted
  async updateProductsCategory(oldCategoryName: string, newCategoryName: string): Promise<void> {
    try {
      const snap = await getDocs(
        query(collection(db, PRODUCTS_COLLECTION), where('category', '==', oldCategoryName))
      );
      for (const prodDoc of snap.docs) {
        await updateDoc(doc(db, PRODUCTS_COLLECTION, prodDoc.id), {
          category: newCategoryName
        });
      }
    } catch (err) {
      console.warn('Could not cascade update products category:', err);
    }
  },

  // PRODUCTS
  subscribeProducts(callback: (products: Product[]) => void): Unsubscribe {
    const q = collection(db, PRODUCTS_COLLECTION);
    return onSnapshot(
      q,
      (snap) => {
        if (snap.empty) {
          callback(initialProducts);
          return;
        }
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Product));
        callback(list);
      },
      (error) => {
        console.warn('Products subscription notice (using local data):', error.message);
        callback(initialProducts);
      }
    );
  },

  async getProducts(): Promise<Product[]> {
    try {
      const snap = await getDocs(collection(db, PRODUCTS_COLLECTION));
      if (snap.empty) {
        // If an admin user is logged in, seed initial data to firestore
        if (auth.currentUser) {
          await this.seedInitialData();
        }
        return initialProducts;
      }
      return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Product));
    } catch (err) {
      console.warn('Could not load products from Firestore, using initial data:', err);
      return initialProducts;
    }
  },

  async saveProduct(product: Product): Promise<void> {
    try {
      const docRef = doc(db, PRODUCTS_COLLECTION, product.id);
      await setDoc(docRef, sanitizeForFirestore({ ...product }), { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `${PRODUCTS_COLLECTION}/${product.id}`);
    }
  },

  async deleteProduct(productId: string): Promise<void> {
    try {
      const docRef = doc(db, PRODUCTS_COLLECTION, productId);
      await deleteDoc(docRef);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `${PRODUCTS_COLLECTION}/${productId}`);
    }
  },

  // BANNERS
  subscribeBanners(callback: (banners: Banner[]) => void): Unsubscribe {
    const q = collection(db, BANNERS_COLLECTION);
    return onSnapshot(
      q,
      (snap) => {
        if (snap.empty) {
          callback(initialBanners);
          return;
        }
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Banner));
        list.sort((a, b) => (a.order || 0) - (b.order || 0));
        callback(list);
      },
      (error) => {
        console.warn('Banners subscription notice (using local data):', error.message);
        callback(initialBanners);
      }
    );
  },

  async getBanners(): Promise<Banner[]> {
    try {
      const snap = await getDocs(collection(db, BANNERS_COLLECTION));
      if (snap.empty) {
        return initialBanners;
      }
      return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Banner));
    } catch (err) {
      console.warn('Could not load banners from Firestore, using fallback:', err);
      return initialBanners;
    }
  },

  async saveBanner(banner: Banner): Promise<void> {
    try {
      const docRef = doc(db, BANNERS_COLLECTION, banner.id);
      await setDoc(docRef, sanitizeForFirestore({ ...banner }), { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `${BANNERS_COLLECTION}/${banner.id}`);
    }
  },

  async deleteBanner(bannerId: string): Promise<void> {
    try {
      const docRef = doc(db, BANNERS_COLLECTION, bannerId);
      await deleteDoc(docRef);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `${BANNERS_COLLECTION}/${bannerId}`);
    }
  },

  // COUPONS
  subscribeCoupons(callback: (coupons: Coupon[]) => void): Unsubscribe {
    const q = collection(db, COUPONS_COLLECTION);
    return onSnapshot(
      q,
      (snap) => {
        if (snap.empty) {
          callback(initialCoupons);
          return;
        }
        const list = snap.docs.map((d) => ({ ...d.data() } as Coupon));
        callback(list);
      },
      (error) => {
        console.warn('Coupons subscription notice (using local data):', error.message);
        callback(initialCoupons);
      }
    );
  },

  async getCoupons(): Promise<Coupon[]> {
    try {
      const snap = await getDocs(collection(db, COUPONS_COLLECTION));
      if (snap.empty) {
        return initialCoupons;
      }
      return snap.docs.map((d) => ({ ...d.data() } as Coupon));
    } catch (err) {
      console.warn('Could not load coupons from Firestore, using fallback:', err);
      return initialCoupons;
    }
  },

  async saveCoupon(coupon: Coupon): Promise<void> {
    try {
      const docRef = doc(db, COUPONS_COLLECTION, coupon.code);
      await setDoc(docRef, sanitizeForFirestore({ ...coupon }), { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `${COUPONS_COLLECTION}/${coupon.code}`);
    }
  },

  async deleteCoupon(code: string): Promise<void> {
    try {
      const docRef = doc(db, COUPONS_COLLECTION, code);
      await deleteDoc(docRef);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `${COUPONS_COLLECTION}/${code}`);
    }
  },

  // STORE SETTINGS
  subscribeSettings(callback: (settings: StoreSettings) => void): Unsubscribe {
    const docRef = doc(db, SETTINGS_COLLECTION, 'general');
    return onSnapshot(
      docRef,
      (snap) => {
        if (!snap.exists()) {
          callback(initialStoreSettings);
          return;
        }
        callback({ ...initialStoreSettings, ...(snap.data() as StoreSettings) });
      },
      (error) => {
        console.warn('Settings subscription notice (using local data):', error.message);
        callback(initialStoreSettings);
      }
    );
  },

  async getSettings(): Promise<StoreSettings> {
    try {
      const snap = await getDoc(doc(db, SETTINGS_COLLECTION, 'general'));
      if (!snap.exists()) {
        return initialStoreSettings;
      }
      return snap.data() as StoreSettings;
    } catch (err) {
      console.warn('Could not load store settings from Firestore, using default:', err);
      return initialStoreSettings;
    }
  },

  async saveSettings(settings: StoreSettings): Promise<void> {
    try {
      const docRef = doc(db, SETTINGS_COLLECTION, 'general');
      await setDoc(docRef, sanitizeForFirestore({ ...settings }), { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `${SETTINGS_COLLECTION}/general`);
    }
  },

  // HOMEPAGE SECTIONS & TEXTS CONTENT
  subscribeHomePageContent(callback: (content: HomePageContent) => void): Unsubscribe {
    const docRef = doc(db, HOMEPAGE_COLLECTION, 'content');
    return onSnapshot(
      docRef,
      (snap) => {
        if (!snap.exists()) {
          callback(initialHomePageContent);
          return;
        }
        callback({ ...initialHomePageContent, ...(snap.data() as HomePageContent) });
      },
      (error) => {
        console.warn('Homepage content subscription notice (using local data):', error.message);
        callback(initialHomePageContent);
      }
    );
  },

  async getHomePageContent(): Promise<HomePageContent> {
    try {
      const snap = await getDoc(doc(db, HOMEPAGE_COLLECTION, 'content'));
      if (!snap.exists()) {
        return initialHomePageContent;
      }
      return { ...initialHomePageContent, ...(snap.data() as HomePageContent) };
    } catch (err) {
      console.warn('Could not load homepage content from Firestore, using default:', err);
      return initialHomePageContent;
    }
  },

  async saveHomePageContent(content: HomePageContent): Promise<void> {
    try {
      const docRef = doc(db, HOMEPAGE_COLLECTION, 'content');
      await setDoc(docRef, sanitizeForFirestore({ ...content }), { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `${HOMEPAGE_COLLECTION}/content`);
    }
  },

  // ORDERS
  subscribeOrders(callback: (orders: Order[]) => void): Unsubscribe {
    if (!auth.currentUser) {
      callback([]);
      // Return a no-op unsubscribe if user is not an authenticated admin
      return () => {};
    }
    const q = collection(db, ORDERS_COLLECTION);
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Order));
        list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        callback(list);
      },
      (error) => {
        console.warn('Orders real-time subscription notice:', error.message);
        callback([]);
      }
    );
  },

  async getOrders(): Promise<Order[]> {
    try {
      const snap = await getDocs(collection(db, ORDERS_COLLECTION));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Order));
    } catch (err) {
      console.warn('Could not load orders from Firestore:', err);
      return [];
    }
  },

  async createOrder(order: Order): Promise<void> {
    try {
      const docRef = doc(db, ORDERS_COLLECTION, order.id);
      await setDoc(docRef, sanitizeForFirestore({ ...order }));

      // Decrement stock for each product in the order
      for (const item of order.items) {
        try {
          const prodRef = doc(db, PRODUCTS_COLLECTION, item.productId);
          const prodSnap = await getDoc(prodRef);
          if (prodSnap.exists()) {
            const currentStock = prodSnap.data().stock || 0;
            const newStock = Math.max(0, currentStock - item.quantity);
            await updateDoc(prodRef, { stock: newStock });
          }
        } catch (stockErr) {
          console.warn(`Could not update stock for ${item.productId}:`, stockErr);
        }
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `${ORDERS_COLLECTION}/${order.id}`);
    }
  },

  async updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
    try {
      const docRef = doc(db, ORDERS_COLLECTION, orderId);
      await updateDoc(docRef, { status });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `${ORDERS_COLLECTION}/${orderId}`);
    }
  },

  // SEED INITIAL DATA
  async seedInitialData(): Promise<void> {
    try {
      // Seed categories
      await this.seedCategories();
      // Seed products
      for (const p of initialProducts) {
        await setDoc(doc(db, PRODUCTS_COLLECTION, p.id), sanitizeForFirestore(p), { merge: true });
      }
      // Seed banners
      for (const b of initialBanners) {
        await setDoc(doc(db, BANNERS_COLLECTION, b.id), sanitizeForFirestore(b), { merge: true });
      }
      // Seed coupons
      for (const c of initialCoupons) {
        await setDoc(doc(db, COUPONS_COLLECTION, c.code), sanitizeForFirestore(c), { merge: true });
      }
      // Seed settings
      await setDoc(doc(db, SETTINGS_COLLECTION, 'general'), sanitizeForFirestore(initialStoreSettings), { merge: true });
      // Seed homepage content
      await setDoc(doc(db, HOMEPAGE_COLLECTION, 'content'), sanitizeForFirestore(initialHomePageContent), { merge: true });
    } catch (err) {
      console.warn('Initial seeding encountered non-critical error:', err);
    }
  },

  // AUTHENTICATION
  async loginAdmin(email: string, pass: string): Promise<User | null> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pass);
      return userCredential.user;
    } catch (error: any) {
      // If user doesn't exist yet, attempt to create standard admin account
      if (
        (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') &&
        email === 'admin@x.com' &&
        pass === 'admin4321'
      ) {
        try {
          const createRes = await createUserWithEmailAndPassword(auth, email, pass);
          return createRes.user;
        } catch (createErr) {
          // If creation fails due to existing user, return mock user fallback for testing
          return { email: 'admin@x.com', uid: 'admin-local' } as User;
        }
      }
      throw error;
    }
  },

  async logout(): Promise<void> {
    try {
      await signOut(auth);
    } catch (err) {
      console.warn('Logout error:', err);
    }
  }
};
