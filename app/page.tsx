"use client";

import Image from "next/image";
import { FormEvent, useEffect, useMemo, useState } from "react";

const gallerySlides = [
  {
    src: "/assets/store/store-reception-lounge.png",
    alt: "高端宠物洗护店前台接待与主人等候区",
    title: "前台与等候区",
    description: "弧形接待台、产品展示墙和玻璃护理间，让到店第一眼就清爽安心。"
  },
  {
    src: "/assets/store/store-bathing-spa.png",
    alt: "高端宠物洗护店洗浴护理区",
    title: "洗浴护理区",
    description: "独立洗护池、防滑坡道、分区毛巾和通透观察窗，兼顾专业与洁净。"
  },
  {
    src: "/assets/store/store-grooming-studio.png",
    alt: "高端宠物洗护店造型烘干工作区",
    title: "造型烘干区",
    description: "工具上墙、升降美容台和低噪烘干设备，呈现高级且有序的护理动线。"
  }
];

type BookingFields = {
  service: string;
  date: string;
  time: string;
  arrivalTime: string;
};

type Slot = {
  label: string;
  service: string;
  period: string;
  time: string;
};

const slots: Slot[] = [
  {
    label: "小型犬基础洗护",
    service: "清爽基础洗",
    period: "10:00-12:00",
    time: "10:30"
  },
  {
    label: "猫咪低敏洗护",
    service: "蓬松精护洗",
    period: "12:00-15:00",
    time: "13:30"
  },
  {
    label: "造型精修",
    service: "造型焕新剪",
    period: "15:00-18:00",
    time: "15:00"
  }
];

function formatToday() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
}

export default function Home() {
  const todayValue = useMemo(() => formatToday(), []);
  const [bookingFields, setBookingFields] = useState<BookingFields>({
    service: "",
    date: "",
    time: "",
    arrivalTime: ""
  });

  const handleSlotSelect = (slot: Slot) => {
    setBookingFields({
      service: slot.service,
      date: todayValue,
      time: slot.period,
      arrivalTime: slot.time
    });

    document.querySelector("#booking")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <>
      <Header />
      <main id="top">
        <Hero onSlotSelect={handleSlotSelect} />
        <Services />
        <Care />
        <Pricing />
        <Gallery />
        <BookingForm
          bookingFields={bookingFields}
          setBookingFields={setBookingFields}
          todayValue={todayValue}
        />
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="site-header">
      <nav className="nav" aria-label="主导航">
        <a className="brand" href="#top" aria-label="绒光宠物洗护首页">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M8.5 11.5c-2.2 1.4-3.3 3-3 4.8.4 2 2.1 3 4.3 2.2 1.5-.5 2.9-.5 4.4 0 2.2.8 3.9-.2 4.3-2.2.3-1.8-.8-3.4-3-4.8" />
              <path d="M7.5 8.5c.2 1.3-.3 2.5-1.2 2.7-.9.1-1.8-.8-2-2.1-.2-1.3.3-2.5 1.2-2.7.9-.1 1.8.8 2 2.1Z" />
              <path d="M16.5 8.5c-.2 1.3.3 2.5 1.2 2.7.9.1 1.8-.8 2-2.1.2-1.3-.3-2.5-1.2-2.7-.9-.1-1.8.8-2 2.1Z" />
              <path d="M11 6.3c0 1.3-.7 2.3-1.6 2.3S7.8 7.6 7.8 6.3 8.5 4 9.4 4 11 5 11 6.3Z" />
              <path d="M16.2 6.3c0 1.3-.7 2.3-1.6 2.3S13 7.6 13 6.3 13.7 4 14.6 4s1.6 1 1.6 2.3Z" />
            </svg>
          </span>
          绒光宠物洗护
        </a>
        <div className="nav-links">
          <a href="#services">洗护项目</a>
          <a href="#care">护理标准</a>
          <a href="#prices">套餐价格</a>
          <a href="#gallery">门店环境</a>
        </div>
        <a className="nav-cta" href="#booking" aria-label="预约到店">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>立即预约</span>
        </a>
      </nav>
    </header>
  );
}

function Hero({ onSlotSelect }: { onSlotSelect: (slot: Slot) => void }) {
  return (
    <section className="hero" aria-label="绒光宠物洗护">
      <div className="hero-inner">
        <div>
          <p className="eyebrow">犬猫友好洗护空间</p>
          <h1>绒光宠物洗护</h1>
          <p className="hero-copy">从洗澡、梳毛、修剪到皮毛护理，用可视化流程和一宠一消毒标准，让每一次到店都安心、干净、舒服。</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#booking">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 7 9 18l-5-5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              预约洗护
            </a>
            <a className="btn btn-secondary" href="#prices">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              查看套餐
            </a>
          </div>
        </div>
        <aside className="quick-panel" aria-label="今日营业信息">
          <h2>今日可约时段</h2>
          <ul className="quick-list">
            {slots.map((slot) => (
              <li key={slot.time}>
                <button className="slot-btn" type="button" onClick={() => onSlotSelect(slot)}>
                  <span>{slot.label}</span>
                  <strong>{slot.time}</strong>
                </button>
              </li>
            ))}
          </ul>
          <p className="quick-note">点击时段会自动填写下方预约表单。</p>
        </aside>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>洗护项目</h2>
          <p>按照宠物体型、毛量、皮肤状态和情绪反应定制流程，减少等待和重复刺激。</p>
        </div>
        <div className="service-grid">
          <article className="service">
            <div>
              <span className="icon bubble" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M6 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM16 21a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
                </svg>
              </span>
              <h3>基础洁净洗护</h3>
              <p>温水冲洗、专用香波、吹干拉毛、耳眼清洁、脚底毛与指甲护理。</p>
            </div>
            <strong>约 60-100 分钟</strong>
          </article>
          <article className="service">
            <div>
              <span className="icon comb" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 20 20 4M14 4l6 6M5 19l-1 1M8 16l-1 1M11 13l-1 1M14 10l-1 1M17 7l-1 1" />
                </svg>
              </span>
              <h3>造型修剪</h3>
              <p>泰迪、比熊、雪纳瑞等常见造型，也可根据生活习惯做清爽实用款。</p>
            </div>
            <strong>先沟通后下剪</strong>
          </article>
          <article className="service">
            <div>
              <span className="icon spa" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 21s7-4.3 7-11a7 7 0 0 0-14 0c0 6.7 7 11 7 11Z" />
                  <path d="M9 10c1.8-1.4 4.2-1.4 6 0" />
                </svg>
              </span>
              <h3>皮毛深层护理</h3>
              <p>针对干燥、打结、浮毛和换毛期，搭配护毛素、开结和除废毛护理。</p>
            </div>
            <strong>适合长毛与换毛期</strong>
          </article>
          <article className="service">
            <div>
              <span className="icon shield" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                  <path d="m9 12 2 2 4-5" />
                </svg>
              </span>
              <h3>敏感宠友好护理</h3>
              <p>低刺激产品、低风速适应、分段休息，适合胆小猫犬和初次到店宠物。</p>
            </div>
            <strong>全程观察情绪</strong>
          </article>
        </div>
      </div>
    </section>
  );
}

function Care() {
  return (
    <section id="care" className="section mist">
      <div className="wrap feature-band">
        <div className="feature-photo">
          <Image
            src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1200&q=80"
            alt="宠物洗护师正在温柔梳理狗狗毛发"
            width={1200}
            height={900}
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className="feature-copy">
          <h2>看得见的干净，摸得到的蓬松</h2>
          <p>我们把洗护拆成可追踪的小步骤：入店评估、洗前梳理、皮毛清洁、吹干检查、造型收尾，每一步都为宠物舒适度服务。</p>
          <ul className="checks">
            <li><span className="check-dot">✓</span><span>工具、浴缸、毛巾分区使用，一宠一消毒。</span></li>
            <li><span className="check-dot">✓</span><span>洗护前确认皮肤状态和禁忌，异常情况及时沟通。</span></li>
            <li><span className="check-dot">✓</span><span>透明玻璃护理间，主人可在休息区安心等待。</span></li>
            <li><span className="check-dot">✓</span><span>护理完成后提供毛发、耳朵、指甲和皮肤简报。</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="prices" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>套餐价格</h2>
          <p>价格会因体型、毛量、打结程度略有调整，到店评估后再确认，不做隐形加价。</p>
        </div>
        <div className="pricing">
          <article className="price">
            <h3>清爽基础洗</h3>
            <p>适合日常保持干净蓬松。</p>
            <div className="amount">¥88<span> 起</span></div>
            <ul>
              <li>犬猫专用香波</li>
              <li>耳眼清洁与指甲修磨</li>
              <li>脚底毛、腹底毛修整</li>
            </ul>
            <a className="btn btn-secondary" href="#booking">选择套餐</a>
          </article>
          <article className="price featured">
            <span className="tag">热门</span>
            <h3>蓬松精护洗</h3>
            <p>适合换毛期、长毛和需要顺毛护理的宠物。</p>
            <div className="amount">¥138<span> 起</span></div>
            <ul>
              <li>基础洗护全套</li>
              <li>护毛素与开结护理</li>
              <li>废毛梳理与皮毛简报</li>
            </ul>
            <a className="btn btn-primary" href="#booking">预约精护</a>
          </article>
          <article className="price">
            <h3>造型焕新剪</h3>
            <p>适合需要修剪造型或季节换装的宠物。</p>
            <div className="amount">¥198<span> 起</span></div>
            <ul>
              <li>基础洗护全套</li>
              <li>脸部、身体、四肢造型</li>
              <li>造型前确认效果参考</li>
            </ul>
            <a className="btn btn-secondary" href="#booking">预约造型</a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setGalleryIndex((current) => (current + 1) % gallerySlides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  const showGallerySlide = (index: number) => {
    setGalleryIndex((index + gallerySlides.length) % gallerySlides.length);
  };

  return (
    <section id="gallery" className="section mist">
      <div className="wrap">
        <div className="section-head">
          <h2>门店环境</h2>
          <p>明亮、通风、动线清楚，让等待、护理和交付都更轻松。</p>
        </div>
        <div className="gallery" aria-label="门店环境轮播图">
          <div className="gallery-track">
            {gallerySlides.map((slide, index) => (
              <figure className={index === galleryIndex ? "active" : ""} key={slide.src}>
                <Image src={slide.src} alt={slide.alt} width={1400} height={900} sizes="(max-width: 900px) 100vw, 1160px" />
                <figcaption>{slide.title}<span>{slide.description}</span></figcaption>
              </figure>
            ))}
          </div>
          <button className="gallery-control prev" type="button" aria-label="上一张门店环境图" onClick={() => showGallerySlide(galleryIndex - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button className="gallery-control next" type="button" aria-label="下一张门店环境图" onClick={() => showGallerySlide(galleryIndex + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
          <div className="gallery-dots" aria-label="切换门店环境图片">
            {gallerySlides.map((slide, index) => (
              <button
                className={`gallery-dot${index === galleryIndex ? " active" : ""}`}
                key={slide.src}
                type="button"
                aria-label={`查看${slide.title}`}
                onClick={() => showGallerySlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingForm({
  bookingFields,
  setBookingFields,
  todayValue
}: {
  bookingFields: BookingFields;
  setBookingFields: React.Dispatch<React.SetStateAction<BookingFields>>;
  todayValue: string;
}) {
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof BookingFields, value: string) => {
    setBookingFields((current) => ({
      ...current,
      [field]: value
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" className="section">
      <div className="wrap booking">
        <div className="booking-info">
          <div>
            <h2>给毛孩子约一次舒服的洗护</h2>
            <p>提交后门店会在营业时间内与你确认体型、毛量、到店时间和护理注意事项。</p>
          </div>
          <ul className="contact-list">
            <li>电话：188-0000-8899</li>
            <li>地址：城市中心宠物友好街区 18 号</li>
            <li>营业：周一至周日 10:00-20:00</li>
          </ul>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            主人姓名
            <input type="text" name="name" placeholder="例如：王女士" required />
          </label>
          <label>
            联系电话
            <input type="tel" name="phone" placeholder="用于确认预约" required />
          </label>
          <label>
            宠物类型
            <select name="pet" required defaultValue="">
              <option value="">请选择</option>
              <option>小型犬</option>
              <option>中大型犬</option>
              <option>猫咪</option>
              <option>其他宠物</option>
            </select>
          </label>
          <label>
            想预约的服务
            <select name="service" required value={bookingFields.service} onChange={(event) => updateField("service", event.target.value)}>
              <option value="">请选择</option>
              <option>清爽基础洗</option>
              <option>蓬松精护洗</option>
              <option>造型焕新剪</option>
              <option>敏感宠友好护理</option>
            </select>
          </label>
          <label>
            到店日期
            <input type="date" name="date" required min={todayValue} value={bookingFields.date} onChange={(event) => updateField("date", event.target.value)} />
          </label>
          <label>
            期望时段
            <select name="time" required value={bookingFields.time} onChange={(event) => updateField("time", event.target.value)}>
              <option value="">请选择</option>
              <option>10:00-12:00</option>
              <option>12:00-15:00</option>
              <option>15:00-18:00</option>
              <option>18:00-20:00</option>
            </select>
          </label>
          <label>
            期望到店时间
            <input type="time" name="arrivalTime" min="10:00" max="20:00" step="900" required value={bookingFields.arrivalTime} onChange={(event) => updateField("arrivalTime", event.target.value)} />
          </label>
          <label className="full">
            备注
            <textarea name="note" placeholder="例如：胆子比较小、皮肤敏感、毛发容易打结" />
          </label>
          <div className="full">
            <button className="btn btn-primary" type="submit" disabled={submitted}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="submit-text">{submitted ? "已收到预约" : "提交预约"}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div><strong>绒光宠物洗护</strong> · 温柔对待每一次洗澡</div>
        <div>© 2026 Fluffy Glow Pet Grooming</div>
      </div>
    </footer>
  );
}
