import dynamic from "next/dynamic";

const Chat = dynamic(() => import("@/components/Chat"), {
  ssr: false,
});

export default function Page() {
  const configId = process.env.NEXT_PUBLIC_HUME_CONFIG_ID;

  return (
    <div className={"grow flex flex-col"}>
      <Chat configId={configId} />
    </div>
  );
}
