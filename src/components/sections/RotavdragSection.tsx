"use client";
import Range from "@/components/rotavdrag/Range";
import Button from "@/components/buttons/Button";
import { useState } from "react";

const RotavdragSection = () => {
  const [numPersons, setNumPersons] = useState(1);
  const [workCost, setWorkCost] = useState(100000);
  const [materialCost, setMaterialCost] = useState(50000);

  const maxRotPerPerson = 50000;
  const rotPercentage = 0.3;
  const potentialRot = workCost * rotPercentage;
  const maxTotalRot = numPersons * maxRotPerPerson;
  const actualRot = Math.min(potentialRot, maxTotalRot);
  const discountedWorkCost = workCost - actualRot;
  const totalCost = discountedWorkCost + materialCost;
  const totalSavings = actualRot;

  const formatCurrency = (value: string | number) => {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  };

  return (
    <section className="section">
      <div className="max-page-width grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-12 md:gap-16 lg:col-span-7">
          <div className="flex flex-col gap-5 md:gap-6">
            <h2 className="h-section">{"Vad innebär ROT\u2011avdraget?"}</h2>
            <p className="max-w-prose whitespace-pre-line text-primary/80">
              {`Med ROT-avdraget kan du få upp till 50 000 kronor i skattereduktion per person och år. Det innebär att du endast behöver betala 70% av arbetskostnaden när du anlitar någon för renoverings- och hantverkstjänster i ditt hem eller fritidshus. \n\nOm du exempelvis har en arbetskostnad på 100 000 kronor kan du få en skattereduktion på 30 000 kronor, vilket sänker din faktiska kostnad till 70 000 kronor. Är ni flera personer i hushållet kan ni tillsammans utnyttja era individuella ROT-avdrag, men den totala skattereduktionen kan aldrig överstiga 30% av arbetskostnaden.\n\nVill du veta exakt hur mycket du kan spara? Testa vår ROT-kalkylator här nedanför och få svaret direkt!`}
            </p>
          </div>
          <div className="flex flex-col gap-8">
            <Range
              title="Personer"
              description="Antal personer som ansöker om ROT-avdraget."
              suffix="st"
              value={numPersons}
              setValue={(value) => setNumPersons(value === 0 ? 1 : value)}
              min={0}
              max={2}
              step={1}
            />
            <Range
              title="Arbetskostnad"
              description="Avdraget baseras på arbetskostnaden."
              suffix="kr"
              value={workCost}
              setValue={setWorkCost}
              min={1000}
              max={500000}
              step={100}
            />
            <Range
              title="Materialkostnad"
              description="Kostnaden för material som används. Här går det inte att få avdrag."
              suffix="kr"
              value={materialCost}
              setValue={setMaterialCost}
              min={0}
              max={500000}
              step={100}
            />
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="flex flex-col gap-5 lg:sticky lg:top-28">
            <h2 className="text-xl md:text-2xl">Resultat</h2>
            <p className="text-base text-primary/80">
              Med {numPersons} {numPersons < 2 ? "person" : "personer"} som
              ansöker om ROT-avdrag och en arbetskostnad på{" "}
              {formatCurrency(workCost)}
              {"\u00a0"}kr får du ett ROT-avdrag på {formatCurrency(actualRot)}
              {"\u00a0"}kr. Detta innebär att du endast betalar{" "}
              {formatCurrency(discountedWorkCost)}
              {"\u00a0"}kr i arbetskostnad. Materialkostnad på{" "}
              {formatCurrency(materialCost)}
              {"\u00a0"}kr tillkommer.
            </p>
            <p aria-live="polite" className="text-base">
              <strong className="font-medium">
                Totalt kommer du att betala {formatCurrency(totalCost)}
                {"\u00a0"}kr för arbetskostnad och materialkostnad. Detta
                innebär att du sparar {formatCurrency(totalSavings)}
                {"\u00a0"}kr i skattereduktion.
              </strong>
            </p>
            <Button
              href="/offertforfragan"
              text="Begär offert"
              className="mt-2 w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RotavdragSection;
