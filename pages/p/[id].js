export async function getServerSideProps({ params }) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/pastes/${params.id}`,
    {
      headers: {
        "x-html-view": "1", // IMPORTANT
      },
    }
  );

  if (res.status !== 200) {
    return { notFound: true };
  }

  const data = await res.json();

  return {
    props: {
      content: data.content,
    },
  };
}

export default function Paste({ content }) {
  return (
    <pre style={{ padding: "40px", whiteSpace: "pre-wrap" }}>
      {content}
    </pre>
  );
}
