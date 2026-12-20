"use client";
import Spinner from "@/components/loaders/Spinner";
import { content } from "@/data/content";
import { IContactForm } from "@/types/IContactForm";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { twMerge } from "tailwind-merge";

const ContactForm = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sendError, setSendError] = useState(false);
  // Med JS validerar react-hook-form; utan JS tar webbläsaren över.
  const [enhanced, setEnhanced] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<IContactForm>({
    defaultValues: {
      FullName: "",
      Email: "",
      PhoneNumber: "",
      Service: "",
      Message: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    setEnhanced(true);
    // Förval av tjänst via ?s=laddbox (från "Jag vill ha en offert")
    const s = new URLSearchParams(window.location.search).get("s");
    const service = content.services.find((x) => x.id === s);
    if (service) setValue("Service", service.title);
  }, [setValue]);

  function generateEmailHTML(data: IContactForm) {
    const formattedMessage = data.Message.replace(/\n/g, "<br>");
    return `<div><p><strong>Namn:</strong></p><p>${data.FullName}</p><p><strong>Email:</strong></p><p><a href="mailto:${data.Email}">${data.Email}</a></p><p><strong>Telefon:</strong></p><p><a href="tel:${data.PhoneNumber}">${data.PhoneNumber}</a></p><p><strong>Intresserad av tjänst:</strong></p><p>${data.Service}</p><p><strong>Meddelande:</strong></p><p>${formattedMessage}</p></div>`;
  }

  const onSubmit = async (data: IContactForm) => {
    const formData = {
      name: data.FullName,
      email: data.Email,
      service: data.Service,
      subject: `Kontaktformulär - ${data.FullName}`,
      message: data.Message,
      messageHtml: generateEmailHTML(data),
    };
    setSendError(false);
    try {
      const res = await fetch("/api/contact-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error(res.statusText);
      setFormSubmitted(true);
      setTimeout(() => reset(), 250);
    } catch {
      setSendError(true);
    }
  };

  const field =
    "block w-full min-h-12 rounded-md border border-primary/20 bg-white px-4 py-3 text-base text-primary shadow-sm transition-colors duration-200 placeholder:text-primary/40 hover:border-primary/40 focus:border-accent-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink aria-[invalid=true]:border-red-700";

  const ErrorText = ({ id, message }: { id: string; message?: string }) => (
    <p
      id={id}
      role="alert"
      className="text-sm font-medium text-red-700 empty:hidden"
    >
      {message}
    </p>
  );

  if (formSubmitted) {
    return (
      <>
        <div
          role="status"
          className="flex flex-col items-start gap-4 border-t-2 border-accent pt-6"
        >
          <h2 className="text-2xl md:text-3xl">Meddelande skickat!</h2>
          <p className="text-primary/80">
            Tack! Vi återkopplar så fort vi kan.
          </p>
          <button
            type="button"
            onClick={() => setFormSubmitted(false)}
            className="mt-2 inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-background transition-colors hover:bg-secondary"
          >
            Stäng
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <form
        id="formular"
        action="/api/contact-form"
        method="post"
        noValidate={enhanced}
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-5"
        name="contact-form"
      >
        <input type="hidden" name="required-field" value="contact-form" />

        <div className="flex flex-col gap-2">
          <label className="text-base font-medium" htmlFor="FullName">
            För- och efternamn
          </label>
          <input
            id="FullName"
            className={field}
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={50}
            aria-invalid={errors.FullName ? true : undefined}
            aria-describedby="FullName-error"
            {...register("FullName", {
              required: "Fyll i namn",
              minLength: { value: 2, message: "Minst 2 tecken" },
              maxLength: { value: 50, message: "Max 50 tecken" },
            })}
          />
          <ErrorText id="FullName-error" message={errors.FullName?.message} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-base font-medium" htmlFor="Email">
              E-postadress
            </label>
            <input
              id="Email"
              className={field}
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              aria-invalid={errors.Email ? true : undefined}
              aria-describedby="Email-error"
              {...register("Email", {
                required: "Fyll i email",
                pattern: {
                  value:
                    /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
                  message: "Ogiltig emailadress",
                },
              })}
            />
            <ErrorText id="Email-error" message={errors.Email?.message} />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-base font-medium" htmlFor="PhoneNumber">
              Telefonnummer
            </label>
            <input
              id="PhoneNumber"
              className={field}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              required
              minLength={10}
              maxLength={20}
              aria-invalid={errors.PhoneNumber ? true : undefined}
              aria-describedby="PhoneNumber-error"
              {...register("PhoneNumber", {
                onChange: (e) => {
                  e.target.value = e.target.value.replace(/[^0-9]/g, "");
                },
                required: "Fyll i telefonnummer",
                pattern: {
                  value: /^[0-9]+$/,
                  message: "Ogiltigt telefonnummer",
                },
                minLength: { value: 10, message: "Minst 10 siffror" },
                maxLength: { value: 15, message: "Max 15 siffror" },
              })}
            />
            <ErrorText
              id="PhoneNumber-error"
              message={errors.PhoneNumber?.message}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-base font-medium" htmlFor="Service">
            Tjänst
          </label>
          <div className="relative">
            <select
              id="Service"
              className={twMerge(field, "cursor-pointer appearance-none pr-12")}
              {...register("Service")}
            >
              <option value="">Vad behöver du hjälp med?</option>
              {content.services.map((service) => (
                <option value={service.title} key={service.id}>
                  {service.title}
                </option>
              ))}
              <option value="Annat">Annat</option>
            </select>
            <ChevronDown
              aria-hidden
              size={20}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-primary/60"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-base font-medium" htmlFor="Message">
            Meddelande
          </label>
          <textarea
            id="Message"
            rows={7}
            required
            minLength={10}
            maxLength={500}
            className={twMerge(field, "resize-y")}
            aria-invalid={errors.Message ? true : undefined}
            aria-describedby="Message-error"
            {...register("Message", {
              required: "Fyll i meddelande",
              minLength: { value: 10, message: "Minst 10 tecken" },
              maxLength: { value: 500, message: "Max 500 tecken" },
            })}
          />
          <ErrorText id="Message-error" message={errors.Message?.message} />
        </div>

        {sendError && (
          <p
            role="alert"
            className="rounded-md border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-800 md:text-base"
          >
            Något gick fel och meddelandet skickades inte. Försök igen eller
            ring oss på{" "}
            <a
              className="whitespace-nowrap font-medium underline"
              href={`tel:${content.company.phone.replace(/[^+\d]/g, "")}`}
            >
              {content.company.phone}
            </a>
            .
          </p>
        )}
        <button
          disabled={isSubmitting}
          type="submit"
          className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-accent px-6 text-base font-medium text-primary transition-colors duration-200 hover:bg-[#5fe0f3] disabled:opacity-60"
        >
          {isSubmitting ? (
            <Spinner
              primaryColor="text-primary"
              secondaryColor="text-background"
              strokeWidth={4}
              height={24}
              width={24}
            />
          ) : (
            "Skicka förfrågan"
          )}
        </button>
      </form>
    </>
  );
};

export default ContactForm;
