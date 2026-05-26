import { initializeApp } from 'firebase/app'
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyDBrLto9pmEs6uqi8aqmjvTkTxgUji3yx8",
  authDomain: "bagstore-804cd.firebaseapp.com",
  projectId: "bagstore-804cd",
  storageBucket: "bagstore-804cd.firebasestorage.app",
  messagingSenderId: "485527716039",
  appId: "1:485527716039:web:dd74897d4e222824403ee2",
  measurementId: "G-DZQ6C6T5XG"
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const products = [
  { name: 'حقيبة مدرسية كلاسيك', description: 'حقيبة ظهر مريحة وعملية للمدرسة بتصميم أنيق', price: 49.99, category: 'school', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', stock: 50 },
  { name: 'حقيبة سفر متوسطة', description: 'حقيبة سفر مثالية للرحلات القصيرة، متينة ومقاومة للماء', price: 89.99, category: 'travel', image_url: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400', stock: 30 },
  { name: 'حقيبة رياضية أنيقة', description: 'حقيبة رياضية عصرية ومتينة مناسبة للنادي', price: 69.99, category: 'sport', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', stock: 100 },
  { name: 'حقيبة لابتوب احترافية', description: 'حقيبة عمل فاخرة مقاومة للماء مع جيوب متعددة', price: 99.99, category: 'work', image_url: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400', stock: 25 },
  { name: 'شنطة ظهر مدرسية ملونة', description: 'شنطة ظهر خفيفة بألوان جميلة ومناسبة للأطفال', price: 34.99, category: 'school', image_url: 'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=400', stock: 80 },
  { name: 'حقيبة سفر كبيرة', description: 'حقيبة سفر كبيرة وعائلية، تسع جميع أغراضك', price: 149.99, category: 'travel', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', stock: 15 },
]

async function seed() {
  console.log('🌱 جاري إضافة المنتجات التجريبية...\n')

  for (const product of products) {
    try {
      const doc = await addDoc(collection(db, 'products'), {
        ...product,
        createdAt: serverTimestamp()
      })
      console.log(`✅ تمت إضافة: ${product.name}`)
    } catch (e) {
      console.log(`❌ فشل إضافة: ${product.name}`)
    }
  }

  console.log('\n🎉 تمت إضافة جميع المنتجات!')
  process.exit(0)
}

seed()
