"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_DATA = [
  {
    question: "How do I know what size air conditioner I need?",
    answer: "The right size system depends on more than just the room size. Factors such as ceiling height, insulation, window size, sun exposure, and how many rooms you want to heat or cool all play a part.\n\nA system that is too small may struggle to keep up and run constantly. A system that is too large can switch on and off too often, which may reduce efficiency and place extra strain on the unit.\n\nDG South West Air can assess your space and recommend a system that suits your home or business properly.",
  },
  {
    question: "Is it better to repair my air conditioner or replace it?",
    answer: "This depends on the age of the system, the type of fault, how often it has needed repairs, and how efficiently it is still running.\n\nIf the unit is fairly new and the issue is minor, a repair may be the best option. If the system is older, breaking down often, or becoming expensive to run, replacement may be the better long-term choice. DG South West Air can inspect your system and provide honest advice on the best way forward.",
  },
  {
    question: "How often should my air conditioner be serviced?",
    answer: "Most air conditioning systems should be professionally serviced at least once a year. Regular servicing helps keep the unit running efficiently, reduces wear on components, and can identify problems before they become larger repairs.\n\nIt is also important to clean the filters regularly and keep the outdoor unit free from leaves, dust, and debris.",
  },
  {
    question: "Why is my air conditioner not cooling properly?",
    answer: "There are several possible reasons an air conditioner may not be cooling properly. Common causes include dirty filters, blocked airflow, thermostat issues, worn parts, or refrigerant leaks.\n\nSome issues are simple to fix, while others need a qualified technician to diagnose them correctly. DG South West Air can inspect the system, identify the cause, and explain the most practical solution.",
  },
  {
    question: "What is the best air conditioning option for multiple rooms?",
    answer: "The right option depends on the layout of your property and how you want each room controlled.\n\nA multi-split system can connect multiple indoor units to one outdoor unit, making it a good option for several rooms. Separate split systems may also suit some homes or offices. For whole-home comfort, a ducted system may be the better solution. DG South West Air can help you compare your options based on the property, budget, and how the space is used.",
  },
  {
    question: "Can air conditioning help with indoor air quality?",
    answer: "Air conditioning can help improve indoor comfort and support better airflow throughout the home or workplace. Clean filters can also help reduce the amount of dust and particles moving through the system.\n\nTo keep the system performing well, filters should be cleaned regularly and servicing should be carried out as recommended. If anyone in the property has allergies, asthma, or respiratory concerns, this should be considered when choosing the right system.",
  },
  {
    question: "How much does it cost to install a new air conditioner?",
    answer: "The cost of a new installation can vary depending on the type of system, the size of the area, access to the installation location, and whether it is a replacement or a completely new install.\n\nBecause every property is different, the best starting point is to have the space assessed properly. DG South West Air can provide guidance based on your needs and the most suitable solution for your property.",
  },
  {
    question: "Can one air conditioner heat and cool my home?",
    answer: "Yes, many modern air conditioning systems are designed to provide both cooling in summer and heating in winter.\n\nThe best option will depend on whether you want to control one room, several rooms, or the whole home or business. DG South West Air can recommend a system that provides year-round comfort and suits the layout of your property.",
  },
  {
    question: "What should I check before summer or winter starts?",
    answer: "Before the hotter or colder months begin, it is a good idea to clean the filters, clear any debris from around the outdoor unit, and make sure airflow is not blocked.\n\nIf the system has not been serviced recently, booking a professional check before peak season can help it perform better and reduce the chance of unexpected problems when you need it most.",
  },
  {
    question: "Why should I use a licensed air conditioning technician?",
    answer: "Air conditioning systems are specialised equipment and should be installed, repaired, and serviced by a qualified professional.\n\nUsing a licensed technician helps ensure the work is completed safely, correctly, and in line with Australian requirements. It also gives you confidence that your system is being handled by someone with the right training and experience.",
  },
];

export default function FaqPageContent() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div data-testid="faq-page" className="pt-20">
      <section className="bg-[#010101] text-[#FAFAFA] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase font-bold text-[#FAFAFA]/60 mb-4">
            Help Centre
          </p>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-tight">
            Frequently Asked<br />Questions
          </h1>
        </div>
      </section>

      <section ref={ref} className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <Accordion type="single" collapsible className="w-full">
            {FAQ_DATA.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                data-testid={`faq-item-${idx}`}
                className="border-b border-[#E5E5E5]"
              >
                <AccordionTrigger
                  className="py-6 text-left font-heading font-bold text-base md:text-lg text-[#010101] hover:no-underline"
                >
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <div className="text-[#010101]/70 text-base leading-relaxed whitespace-pre-line">
                    {faq.answer}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
