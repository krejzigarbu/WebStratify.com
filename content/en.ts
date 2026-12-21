import type { Sadrzaj } from "./tip";

// Engleski tekstovi sajta. Menjajte tekst između navodnika;
// id-jevi su sidra u URL-u (npr. /en#services).
export const en = {
  jezik: "en",
  nazivJezika: { oznaka: "EN", naziv: "English" },
  metapodaci: {
    naslov: "WebStratify · Websites, digital marketing and AI automation",
    opis:
      "We build websites, manage social media and automate enquiry handling, so customers can find you and your team knows who still needs a reply.",
    opisSlike: "The WebStratify mark on a dark olive background with folded layers and an orange line.",
  },
  prviEkran: {
    naslov: "From search to reply.",
    uvod:
      "We build websites, manage social media and automate how enquiries are handled, so customers can find you and your team can see who is still waiting for a reply.",
    dugmeUpit: "Send an enquiry",
    dugmeUsluge: "See our services",
  },
  sekcije: {
    services: { id: "services", oznaka: "Services", naslov: "How we help" },
    process: { id: "process", oznaka: "Process", naslov: "From first call to handover." },
    about: { id: "about", oznaka: "About", naslov: "A small team, clear ownership." },
    faq: { id: "faq", oznaka: "FAQ", naslov: "Before you get in touch." },
    contact: { id: "contact", oznaka: "Contact", naslov: "What would you like to improve?" },
  },
  usluge: {
    uvod:
      "We work in three areas. You can choose one or combine them, depending on where you need help most.",
    oznake: { problem: "The problem", isporuke: "What you get" },
    oblasti: {
      "digitalni-marketing": {
        naslov: "Digital marketing",
        problem:
          "Social media takes time you don't have, so posts go out irregularly and it's hard to tell which content brings in enquiries.",
        isporuke: [
          "Social media strategy",
          "Instagram and Facebook management",
          "Content calendar",
          "Short-form video",
          "Tracking enquiries that come from your content",
        ],
      },
      "sajtovi-i-seo": {
        naslov: "Websites and SEO",
        problem:
          "Customers look for you online, but your website is slow, outdated or doesn't exist yet, so they can't find clear information about what you offer.",
        isporuke: [
          "Brochure website design and build",
          "Website maintenance",
          "Faster loading",
          "Technical and local SEO",
          "Pages for individual services",
          "Search performance tracking",
        ],
      },
      "ai-automatizacija": {
        naslov: "AI automation",
        problem:
          "Enquiries arrive from several places, get copied by hand, and it's easy to lose track of who is still waiting for a reply.",
        isporuke: [
          "Enquiry forms",
          "CRM integration",
          "Team notifications",
          "Reply reminders",
          "Chatbots",
          "AI-drafted replies, checked by your staff",
        ],
      },
    },
    zanimaMe: "I'm interested in this service",
    saradnja: {
      naslov: "How we can work together",
      jednokratna: {
        naziv: "One-off build",
        opis: "We agree the scope, do the work and hand it over to you.",
      },
      mesecna: {
        naziv: "Monthly maintenance",
        opis: "Month by month, we run and improve what we've handed over.",
      },
    },
  },
  nacinRada: {
    uvod: "We work together in four steps, so you know what to expect.",
    koraci: [
      {
        naslov: "Discovery and scope",
        opis: "We talk through what you need and agree together exactly what we'll do.",
      },
      {
        naslov: "Build",
        opis: "We do the work we've agreed on together.",
      },
      {
        naslov: "Testing",
        opis: "Before handover, we check that everything works as it should.",
      },
      {
        naslov: "Handover and support",
        opis: "We hand over the finished work and answer any questions that come up afterwards. If you like, we carry on with monthly maintenance.",
      },
    ],
  },
  oNama: {
    predstavljanje: [
      "WebStratify is a Serbian agency for digital marketing, website design and maintenance, SEO and AI automation.",
      "Our job is to help small and medium-sized service businesses be found more easily by their customers, and help their team reply to every customer.",
    ],
    naslovTrzista: "Where we work",
    trzista: [
      {
        naziv: "The region",
        opis: "Businesses from countries in the region.",
      },
      {
        naziv: "International clients",
        opis: "Businesses from abroad, with whom we can work in English.",
      },
    ],
  },
  cestaPitanja: {
    pitanja: [
      {
        pitanje: "What do the price and timeline depend on?",
        odgovor:
          "On the scope of the work: how many pages or channels there are, how much content we prepare and how much you do, and how many tools the automation connects. Once we have agreed the scope together, we send a quote with the price and timeline.",
      },
      {
        pitanje: "Can you improve the website I already have?",
        odgovor:
          "Yes, you don't have to start from scratch. We can speed up your current website, add pages for individual services or improve its SEO. We agree exactly what we do in our first conversation.",
      },
      {
        pitanje: "What does monthly maintenance include?",
        odgovor:
          "Month by month, we run and improve what we handed over: we update the website and check that it works, publish content to plan and check that the automations are running. Maintenance is optional: you can arrange it after a one-off build, and exactly what it covers is agreed with each client separately.",
      },
      {
        pitanje: "Do I have to change the tools I already use for automation?",
        odgovor:
          "Not necessarily. Wherever possible, we connect the tools you already use, such as email, a spreadsheet or a CRM. If a tool doesn't allow this, we explain why and suggest a replacement before changing anything.",
      },
    ],
  },
  kontakt: {
    uvod: "Tell us briefly what you need. We'll reply to the email address you enter.",
    polja: {
      ime: "Name",
      email: "Email",
      oblast: "Service",
      poruka: "Message",
    },
    izaberiOblast: "Choose a service",
    preporuka: "I'd like a recommendation",
    dugme: "Send enquiry",
    emailUvod: "Prefer to write directly? Our address is",
    greske: {
      ime: {
        obavezno: "Please enter your name.",
        predugacko: "Your name can be up to 100 characters long.",
      },
      email: {
        obavezno: "Please enter your email address.",
        neispravan: "Please enter a valid email address, for example name@company.com.",
      },
      oblast: {
        obavezno: "Please choose a service.",
        nepoznata: "Please choose a service from the list.",
      },
      poruka: {
        obavezno: "Please write a message.",
        predugacko: "Your message can be up to 5,000 characters long.",
      },
    },
    poslato: "Sent. Thank you for your enquiry, we'll reply to the email address you entered.",
    greskaSlanja:
      "Sending failed, so your enquiry has not been sent. Please try again with the “Send enquiry” button, or send it from your own email app using the button below. If no email opens, copy the message text and send it from your own address.",
    mailto: {
      objasnjenje:
        "Sending directly from the website isn't available at the moment, so your enquiry has not been sent. Please send it from your own email app: the button below opens a new email with your message already filled in, and you send it like any other email. If no email opens, copy the message text and send it from your own address.",
      otvori: "Open email app",
      kopiraj: "Copy message text",
      kopirano: "Message text copied. Paste it into an email to",
      kopiranjeNeuspelo: "Copying didn't work. Please copy your message from the form manually and send it to",
      mejl: {
        naslov: "Enquiry from the WebStratify website",
        ime: "Name",
        oblast: "Service",
        poruka: "Message",
      },
    },
  },
  zaglavlje: {
    oznakaMenija: "Main menu",
    dugmeMenija: "Menu",
    meni: {
      services: "Services",
      process: "Process",
      about: "About",
      faq: "FAQ",
      contact: "Contact",
    },
  },
  podnozje: {
    naslovNavigacije: "On this page",
    jezik: "Language",
    prava: "All rights reserved.",
  },
  naVrh: "Back to top",
  nePostoji: {
    poruka: "This page does not exist.",
    nazad: "Back to the homepage",
  },
} satisfies Sadrzaj;
