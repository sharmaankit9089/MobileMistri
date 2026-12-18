# MobileMistri phone catalogue

The [phone list](../src/lib/phoneBrands.json) feeds repair booking, search, quote requests, brand and city pages, and the sitemap. The list is maintained manually. It prioritises Indian handsets and includes selected international releases for customers with imported devices. A listing lets a customer request a quote. The repair team confirms parts and pricing.

## Adding or correcting a device

1. Check the manufacturer's product page or launch announcement. Add the full model name once under the appropriate brand and series. The first models in each series appear first in the picker. Include clearly different variants such as Pro and Pro+. Storage capacity and colour normally share one entry.
2. Keep names unique across brands, including the models grouped under Other brand. The form supplies the manual entry option. Place new phone brands before Other brand and check the first nine brands on the booking page.
3. For a renamed phone, keep the previous repair URL working in [ModelPage](../src/pages/ModelPage.jsx). Add alternate search terms in [repairs.js](../src/lib/repairs.js) when needed.
4. From the frontend directory, run `npm test -- --watchAll=false --runInBand` and `npm run build`. The build regenerates the sitemap for a selection of models. Confirm the new model in both the booking and quote forms.

## Reference pages checked on 17 December 2026

These are the main sources for the recent additions. Some pages change as new phones launch.

| Brand | Product lists and launch information |
| --- | --- |
| Apple | [Identify your iPhone](https://support.apple.com/en-in/108044) |
| Samsung | [Galaxy India](https://www.samsung.com/in/smartphones/), [Samsung model list](https://www.gadgets360.com/mobiles/samsung-phones) |
| OnePlus | [India store](https://www.oneplus.in/store/phone), [Nord](https://www.oneplus.in/nord-ce6-lite), [OnePlus releases](https://www.gadgets360.com/mobiles/oneplus-phones) |
| Google | [Pixel phones in India](https://store.google.com/in/category/phones?hl=en-IN) |
| Vivo and iQOO | [Vivo India](https://www.vivo.com/in/products), [Vivo store](https://shop.vivo.com/in/products/phone), [iQOO India](https://www.iqoo.com/in/products), [iQOO releases](https://www.gadgets360.com/mobiles/iqoo-phones) |
| OPPO | [OPPO India](https://www.oppo.com/in/smartphones/), [OPPO releases](https://www.gadgets360.com/mobiles/oppo-phones) |
| Xiaomi, Redmi and POCO | [Xiaomi India](https://www.mi.com/in/phone/), [POCO Global](https://www.mi.com/global/poco/), [POCO releases](https://www.gadgets360.com/mobiles/poco-phones), [Xiaomi releases](https://www.gadgets360.com/mobiles/xiaomi-phones) |
| Nothing and CMF | [Nothing India](https://in.nothing.tech/collections/phones) |
| Motorola and Realme | [Motorola India](https://www.motorola.in/), [Realme India](https://www.realme.com/in/) |
| Infinix and Tecno | [Infinix India](https://infinixmobiles.in/collections/smartphones), [Tecno India](https://www.tecno-mobile.in/), [Tecno releases](https://www.gadgets360.com/mobiles/tecno-phones) |
| Lava | [Lava releases](https://www.gadgets360.com/mobiles/lava-phones) |
| Honor and Asus | [Honor India](https://www.honor.com/in/phones/), [Honor Global](https://www.honor.com/global/phones/), [Asus India](https://www.asus.com/in/mobile-handhelds/phones/all-series/) |
| HMD and Nokia | [HMD India](https://www.hmd.com/en_in/smartphones), [Nokia G42](https://www.hmd.com/en_in/nokia-g-42) |
