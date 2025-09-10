"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/json";

export default function FAQ() {
  return (
    <section className="container mx-auto px-6 md:px-0 py-24">
      <div className="text-center">
        <div className="inline-flex items-center bg-[#e1ffd4] h-[33px] px-3.5 rounded-full text-sm font-bold mb-2">
          <span>Do you have</span>
        </div>
        <h2 className="text-3xl md:text-[42px] font-medium text-foreground mb-5">
          Any
          <span className="font-allison font-normal text-[#83cc61] mt-2 ms-2 text-[55px]">
            Questions
          </span>
        </h2>
      </div>
      <Accordion type="single" collapsible className="w-full" data-aos="fade-up">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border-0"
          >
            <AccordionTrigger className="text-left text-[#35404E] text-[17px] font-semibold border-b border-[#7f7f7f] rounded-0">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-base font-normal text-[#7B8893] pt-[15px] pb-[5px] mb-6">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
