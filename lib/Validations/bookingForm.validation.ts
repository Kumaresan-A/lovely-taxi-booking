import { z } from "zod";

export const FORM_SCHEMA = z.object({
    id: z.number().optional(),
    pickup: z.string().min(2, {
      message: "Pickup location must be at least 2 characters.",
    }),
    destination: z.string().min(2, {
      message: "Destination must be at least 2 characters.",
    }),
    date: z.date({
      required_error: "A date is required.",
    }),
    time: z.string({
      required_error: "A time is required.",
    }),
    vehicleType: z.string(),
});

export const FROM_INTIAL_VALUE = {
    id: 0,
    pickup: "",
    destination: "",
    date: new Date(),
    time: "",
    vehicleType: "",
  };
