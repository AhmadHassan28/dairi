export default function InfantWarning({ text }: { text: string }) {
  return <aside className="rounded-2xl border border-danger/30 bg-red-50 p-4 text-sm font-semibold leading-6 text-danger" role="note">{text}</aside>;
}
