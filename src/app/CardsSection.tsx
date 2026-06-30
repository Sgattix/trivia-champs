import Card from "../components/Card";

export default function CardsSection() {
  return (
    <section className="flex justify-center mt-[-60px] z-10 relative">
      <div className="bg-white rounded-lg shadow-lg flex flex-col md:flex-row gap-0 md:gap-0 overflow-hidden w-[95%] max-w-3xl">
        <Card
          icon="/file.svg"
          alt="Daily Quiz"
          title="Daily Quiz"
          description="Start now →"
          border="border-b md:border-b-0 md:border-r border-gray-200"
        />
        <Card
          icon="/next.svg"
          alt="Random Quiz"
          title="Random Quiz"
          description="Start now →"
          bg="bg-[#f9006c]"
          textColor="text-white"
        />
        <Card
          icon="/globe.svg"
          alt="Community"
          title="Community"
          description="Check it out →"
          border="border-t md:border-t-0 md:border-l border-gray-200"
        />
      </div>
    </section>
  );
}
