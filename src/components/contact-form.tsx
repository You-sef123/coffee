"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "@/lib/actions";
import { useLanguage } from "@/context/language-context";


const formSchemas = {
  en: z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Please enter a valid email." }),
    message: z.string().min(10, { message: "Message must be at least 10 characters." }),
  }),
  ar: z.object({
    name: z.string().min(2, { message: "يجب أن يكون الاسم 2 أحرف على الأقل." }),
    email: z.string().email({ message: "يرجى إدخال بريد إلكتروني صحيح." }),
    message: z.string().min(10, { message: "يجب أن تكون الرسالة 10 أحرف على الأقل." }),
  }),
};

const content = {
    en: {
        name: "Name",
        namePlaceholder: "Your full name",
        email: "Email",
        emailPlaceholder: "example@email.com",
        message: "Your message",
        messagePlaceholder: "Type your message here...",
        send: "Send",
        sending: "Sending...",
        successTitle: "Message sent successfully",
        successDescription: "Thank you for contacting us, we will get back to you as soon as possible.",
        errorTitle: "Something went wrong",
        errorDescription: "We could not send your message. Please try again."
    },
    ar: {
        name: "الاسم",
        namePlaceholder: "اسمك الكامل",
        email: "البريد الإلكتروني",
        emailPlaceholder: "example@email.com",
        message: "رسالتك",
        messagePlaceholder: "اكتب رسالتك هنا...",
        send: "إرسال",
        sending: "جار الإرسال...",
        successTitle: "تم إرسال الرسالة بنجاح",
        successDescription: "شكرًا لتواصلك معنا، سنرد عليك في أقرب وقت ممكن.",
        errorTitle: "حدث خطأ ما",
        errorDescription: "لم نتمكن من إرسال رسالتك. يرجى المحاولة مرة أخرى."
    }
}


export function ContactForm() {
  const { language } = useLanguage();
  const c = content[language];
  const formSchema = formSchemas[language];
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const result = await submitContactForm(values);
      if (result.success) {
        toast({
          title: c.successTitle,
          description: c.successDescription,
        });
        form.reset();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: c.errorTitle,
        description: c.errorDescription,
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{c.name}</FormLabel>
              <FormControl>
                <Input placeholder={c.namePlaceholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{c.email}</FormLabel>
              <FormControl>
                <Input placeholder={c.emailPlaceholder} {...field} dir="ltr" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{c.message}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={c.messagePlaceholder}
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full font-headline text-lg" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? c.sending : c.send}
        </Button>
      </form>
    </Form>
  );
}
