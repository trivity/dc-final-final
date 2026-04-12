import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useScrollReveal } from "../hooks/useScrollReveal";

const REGIONS = [
  {
    id: "bunbury",
    label: "Bunbury",
    suburbs: "Bunbury, East Bunbury, South Bunbury, Carey Park, Withers, College Grove, Glen Iris, Usher, Picton, Eaton, Millbridge, Pelican Point, Australind, Leschenault, Dalyellup, Gelorup",
    heading: "Bunbury's Go-To Air Conditioning Experts",
    body: "As East Bunbury locals ourselves, we know the Bunbury region inside and out. From beachside homes in Dalyellup to commercial spaces in the CBD, we provide fast, reliable air conditioning services tailored to Bunbury's unique coastal climate. Our deep ties to the community mean you're not just getting a technician - you're getting a neighbour who takes pride in their work.",
    image: "https://images.unsplash.com/photo-1621769166090-3a40fec15272?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwxfHxidW5idXJ5JTIwd2VzdGVybiUyMGF1c3RyYWxpYSUyMGxhbmRzY2FwZXxlbnwwfHx8fDE3NzU5NTgxMzV8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "margaret-river",
    label: "Margaret River",
    suburbs: "Margaret River, Cowaramup, Gracetown, Prevelly, Gnarabup, Rosa Brook, Karridale, Witchcliffe, Augusta, Kudardup",
    heading: "Air Conditioning for the Margaret River Region",
    body: "The Margaret River region's mix of wineries, tourism businesses, and growing residential areas demands reliable climate control year-round. We service everything from boutique cellar doors to family homes, understanding the region's seasonal temperature swings and the importance of keeping your space comfortable for guests and family alike.",
    image: "https://images.unsplash.com/photo-1621769166090-3a40fec15272?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwxfHxidW5idXJ5JTIwd2VzdGVybiUyMGF1c3RyYWxpYSUyMGxhbmRzY2FwZXxlbnwwfHx8fDE3NzU5NTgxMzV8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "collie",
    label: "Collie & Surrounds",
    suburbs: "Collie, Allanson, Dardanup, Boyanup, Roelands, Waterloo, Wellington Mill, Worsley, Burekup, Crooked Brook, Ferguson",
    heading: "Trusted AC Services in Collie & Surrounds",
    body: "From Collie's hot inland summers to the rolling hills of Dardanup and Ferguson, our team provides expert air conditioning services across the region. We understand the unique demands of both rural properties and town residences, delivering solutions that work efficiently in the South West's variable inland climate.",
    image: "https://images.unsplash.com/photo-1757032542921-a465d94a622c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHxhdXN0cmFsaWFuJTIwbG9jYWwlMjBzcG9ydHMlMjBmaWVsZCUyMGNvbW11bml0eXxlbnwwfHx8fDE3NzU5NTgxMjN8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "manjimup",
    label: "Manjimup & South",
    suburbs: "Manjimup, Pemberton, Nannup, Deanmill, Jardee, Quinninup, Palgarup, Peerabeelup, Nyamup, Beedelup, Windy Harbour",
    heading: "AC Installation & Repair in Manjimup & Surrounds",
    body: "Servicing the southern reaches of the South West, from Manjimup to Pemberton and beyond. Whether you're a timber town local or running a tourism business in the tall timber country, we deliver the same reliable, professional service that has earned us 50+ five-star reviews across the region.",
    image: "https://images.unsplash.com/photo-1621769166090-3a40fec15272?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwxfHxidW5idXJ5JTIwd2VzdGVybiUyMGF1c3RyYWxpYSUyMGxhbmRzY2FwZXxlbnwwfHx8fDE3NzU5NTgxMzV8MA&ixlib=rb-4.1.0&q=85",
  },
];

export default function ServiceAreasSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      data-testid="service-areas-section"
      ref={ref}
      className="bg-[#FAFAFA] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#010101]/60 mb-4">
          Where We Work
        </p>
        <h2
          className={`font-heading font-bold text-3xl md:text-4xl tracking-tight text-[#010101] mb-10 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          Service Areas
        </h2>

        <Tabs defaultValue="bunbury" className="w-full">
          <TabsList
            data-testid="service-areas-tabs"
            className="w-full flex flex-wrap justify-start gap-1 bg-transparent h-auto p-0 mb-8"
          >
            {REGIONS.map((region) => (
              <TabsTrigger
                key={region.id}
                value={region.id}
                data-testid={`tab-${region.id}`}
                className="px-5 py-2.5 text-sm font-medium data-[state=active]:bg-[#010101] data-[state=active]:text-[#FAFAFA] bg-[#E5E5E5] text-[#010101] rounded-none transition-colors"
              >
                {region.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {REGIONS.map((region) => (
            <TabsContent key={region.id} value={region.id}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7">
                  <h3 className="font-heading font-bold text-2xl text-[#010101] mb-4">
                    {region.heading}
                  </h3>
                  <p className="text-[#010101]/80 text-base leading-relaxed mb-6">
                    {region.body}
                  </p>
                  <div>
                    <p className="text-xs tracking-[0.15em] uppercase font-bold text-[#010101]/50 mb-2">
                      Suburbs We Cover
                    </p>
                    <p className="text-sm text-[#010101]/70 leading-relaxed">
                      {region.suburbs}
                    </p>
                  </div>
                </div>
                <div className="md:col-span-5">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={region.image}
                      alt={`${region.label} area`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
