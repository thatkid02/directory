function getAnalyticsScript(id: string) {
  return `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');
`.replace(/\n/g, '');
}

type Props = {
  id: string;
};

export default function GoogleAnalytics({ id }: Props) {
  const safeId = /^G-[A-Z0-9]+$/.test(id) ? id : '';
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${safeId}`} />
      <script
        dangerouslySetInnerHTML={{ __html: getAnalyticsScript(safeId) }}
      />
    </>
  );
}
