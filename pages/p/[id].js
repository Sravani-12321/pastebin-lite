export async function getServerSideProps({ params }) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/pastes/${params.id}`
  );

  if (res.status !== 200) return { notFound: true };

  const data = await res.json();
  return { props: { content: data.content } };
}

export default function Paste({ content }) {
  return <pre style={{ padding: 30 }}>{content}</pre>;
}
