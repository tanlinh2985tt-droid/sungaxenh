const NextSeoConfig = {
  title: null,
  titleTemplate: "%s | ATP - dịch vụ kế toán, thuế, tài chính ",
  defaultTitle: "ATP - dịch vụ kế toán, thuế, tài chính",
  description: "ATP - dịch vụ kế toán, thuế, tài chính",
  additionalMetaTags: [
    {
      property: "keywords",
      content: "atp, ke toan, kiem toan, dich vu thue, tai chinh, tuyen dung, viec lam ke toan",
    },
    {
      name: "viewport",
      content: "width=device-width, initial-scale=1, maximum-scale=1",
    },
  ],
  additionalLinkTags: [
    {
      rel: "icon",
      href: "/assets/images/logo.png",
    },
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: process.env.NEXTAUTH_URL,
    siteName: "ATP Accounting",
    description: "ATP Accounting",
    images: [
      {
        url: "https://i.imgur.com/w5FHB4G.jpeg",
        width: 1200,
        height: 628,
      },
    ],
  },
  facebook: {
    appId: process.env.FACEBOOK_APPID,
  },
  twitter: {
    handle: "@sungaxenh",
    site: "@sungaxenh",
    cardType: "summary_large_image",
  },
};
export default NextSeoConfig;
