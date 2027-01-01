import { CheckCircle2, Truck } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { useLang } from '../context/LanguageContext'
import deliveryImg from '../assets/delivery_pickup.png'

const COPY = {
  en: {
    eyebrow: 'Dedicated Couriers',
    title: 'Meet our Pickup & Delivery Team',
    lead: 'Uniformed, punctual couriers collect directly from your hotel lobby or room door and return your garments fresh, pressed, and neatly packaged.',
    points: [
      'Direct hotel lobby & reception coordination',
      'Tagged garment bags for zero mix-ups',
      'Live WhatsApp arrival updates',
    ],
    btn: 'Book Pickup on WhatsApp',
  },
  ar: {
    eyebrow: 'فريق توصيل مخصص',
    title: 'تعرّف على فريق الاستلام والتوصيل',
    lead: 'مندوبون محترفون ودقيقون في المواعيد يستلمون غسيلك من لوبي الفندق أو باب غرفتك ويعيدونه نظيفاً ومغلفاً بعناية.',
    points: [
      'تنسيق مباشر مع استقبال ولوبي الفندق',
      'ترقيم أكياس الملابس لضمان عدم الاختلاط',
      'تحديثات فورية لموعد الوصول عبر واتساب',
    ],
    btn: 'احجز الاستلام عبر واتساب',
  },
}

export default function DeliveryTeam() {
  const { lang } = useLang()
  const t = COPY[lang] || COPY.en

  return (
    <section id="delivery" className="bg-[#F0F4F1] border-y border-[#0B241A]/6">
      <div className="section-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 text-center lg:text-start">
            <span className="section-eyebrow mb-4">
              <Truck size={13} />
              {t.eyebrow}
            </span>
            <h2 className="section-title mb-4">{t.title}</h2>
            <p className="section-lead mx-auto lg:mx-0 mb-6">{t.lead}</p>

            <ul className="space-y-2.5 mb-8 list-none p-0 m-0 max-w-md mx-auto lg:mx-0 text-start">
              {t.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#0D1F17]"
                >
                  <CheckCircle2 size={17} className="text-[#16A34A] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <WhatsAppButton
              isGeneral
              label={t.btn}
              size="lg"
              variant="primary"
            />
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="rounded-3xl overflow-hidden border border-[#0B241A]/10 shadow-[0_20px_48px_-18px_rgba(11,36,26,0.2)] bg-white">
              <img
                src={deliveryImg}
                alt="Easy Laundry Makkah Pickup & Delivery Team"
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
