"use client";

import React from "react";
import { ServiceInquiryForm } from "./ServiceInquiryForm";

interface BookingFormProps {
  locale: string;
  dict?: any;
}

export const BookingForm: React.FC<BookingFormProps> = ({ locale }) => {
  return <ServiceInquiryForm locale={locale} />;
};
