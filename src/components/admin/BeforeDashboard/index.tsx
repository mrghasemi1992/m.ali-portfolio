import { Banner } from '@payloadcms/ui/elements/Banner'
import React from 'react'

import { SeedButton } from '../SeedButton'

import './index.scss'

const baseClass = 'before-dashboard'

const BeforeDashboard: React.FC = () => (
  <div className={baseClass}>
    <Banner className={`${baseClass}__banner`} type="success">
      <h4>به پنل مدیریت سایت خوش آمدید</h4>
    </Banner>
    <ul className={`${baseClass}__list`}>
      <li>
        تازه‌کار هستید؟{' '}
        <a href="/payload-guide/index.html" target="_blank" rel="noreferrer">
          راهنمای کامل پنل
        </a>{' '}
        قدم‌به‌قدم نشان می‌دهد هر چیز کجاست و چطور عوض می‌شود.
      </li>
      <li>
        متن‌ها و تصاویر هر بخش در <strong>صفحه‌ی اصلی</strong> و نام، راه‌های ارتباطی و سئو در{' '}
        <strong>تنظیمات سایت</strong> است.
      </li>
      <li>
        ریلزها، ویدیوها، کارهای گرافیکی، عکس‌ها و لوگوهای همکاری در گروه{' '}
        <strong>نمونه‌کارها</strong> هستند. ترتیب نمایش را با کشیدن ردیف‌ها در فهرست هر مجموعه عوض
        کنید.
      </li>
      <li>
        هر تغییری بلافاصله روی{' '}
        <a href="/" target="_blank" rel="noreferrer">
          سایت
        </a>{' '}
        اعمال می‌شود.
      </li>
      <li>
        <SeedButton /> برای پر کردن سایت با محتوای نمونه‌ی طرح v5.{' '}
        <strong>همه‌ی محتوای فعلی پاک می‌شود.</strong>
      </li>
    </ul>
  </div>
)

export default BeforeDashboard
