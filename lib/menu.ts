export type MenuLink = {
  title: string;
  href: string;
};

export type MenuDropdown = {
  title: string;
  href: string;
  items: MenuLink[];
};

export type MenuItem = {
  title: string;
  href: string;
  dropdown?: MenuDropdown[];
};

const HIDDEN_DROPDOWN_TITLES = new Set([
  "Trademark Services",
  "Business Services",
  "Financial Services",
]);

export function shouldHideDropdownTitle(title: string) {
  return HIDDEN_DROPDOWN_TITLES.has(title);
}

export const menuItems: MenuItem[] = [
  { title: "Home", href: "/" },
  {
    title: "About Us",
    href: "/about",
  },
  {
    title: "Trademark Services",
    href: "/",
    dropdown: [
      {
        title: "Trademark Services",
        href: "/",
        items: [
          { title: "Trademark Registration", href: "/trademark-registration" },
          {
            title: "Comprehensive Trademark Search",
            href: "/comprehensive-trademark-search",
          },
          {
            title: "International Trademark Registration",
            href: "/international-trademark-registration",
          },
          { title: "Trademark Consultation", href: "/trademark-consultation" },
          { title: "Trademark Renewal", href: "/trademark-renewal" },
          { title: "IPO Representation", href: "/ipo-representation" },
          { title: "Copyright Registration", href: "/copyright-registration" },
          { title: "Amazon Brand Registry", href: "/amazon-brand-registry" },
          { title: "Office Action Response", href: "/office-action-response" },
        ],
      },
      {
        title: "",
        href: "/",
        items: [
          { title: "Cease & Desist Letters", href: "/cease-and-desist-letters" },
          { title: "Statement Of Use", href: "/statement-of-use" },
          { title: "Co-Existence Agreement", href: "/co-existence-agreement" },
          {
            title: "Abandoned Trademark Refiling",
            href: "/abandoned-trademark-refiling",
          },
          { title: "Trademark Monitoring", href: "/trademark-monitoring" },
          { title: "Domain Resolution", href: "/domain-resolution" },
          {
            title: "Trademark Protection Coverage",
            href: "/trademark-protection-coverage",
          },
          { title: "Ownership Transfer", href: "/ownership-transfer" },
          { title: "Application Maintenance", href: "/application-maintenance" },
        ],
      },
    ],
  },
  {
    title: "Business Services",
    href: "/",
    dropdown: [
      {
        title: "Business Services",
        href: "/",
        items: [
          { title: "Company Formation", href: "/company-formation" },
          { title: "Company Name Change", href: "/company-name-change" },
          { title: "Company Dissolution", href: "/company-dissolution" },
          { title: "Due Diligence Process", href: "/due-diligence-process" },
          {
            title: "Data Protection & Privacy Law",
            href: "/data-protection-and-privacy-law",
          },
          { title: "Company Renewals", href: "/company-renewals" },
          {
            title: "Nominee Director Secretarial Services",
            href: "/nominee-director-secretarial-services",
          },
          { title: "Web Design Service", href: "/web-design-services" },
          { title: "IT & Commercial Law", href: "/it-and-commercial-law" },
          {
            title: "Certificate of Good Standing",
            href: "/certificate-of-good-standing",
          },
        ],
      },
    ],
  },
  {
    title: "Financial Services",
    href: "/",
    dropdown: [
      {
        title: "Financial Services",
        href: "/",
        items: [
          { title: "Bookkeeping", href: "/bookkeeping" },
          { title: "Tax Advisory & Filing", href: "/tax-advisory-and-filing" },
          { title: "CFO Services", href: "/cfo-services" },
        ],
      },
    ],
  },
  { title: "Contact Us", href: "/contact" },
];
