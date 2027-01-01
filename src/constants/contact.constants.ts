import type { ContactFormData } from "@/types/contact.types";

export const INITIAL_CONTACT_FORM_DATA: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

/** Web3Forms. Used only when PROFILE.contactFormKey is set. */
export const CONTACT_FORM_ENDPOINT = "https://api.web3forms.com/submit";
