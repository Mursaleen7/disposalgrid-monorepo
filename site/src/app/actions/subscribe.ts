"use server";

import { supabase } from "@/lib/supabase";

export async function subscribeToNewsletter(email: string) {
  if (!email || !email.includes("@")) {
    return { success: false, error: "Please enter a valid email address." };
  }

  try {
    // Attempt to insert the email into the newsletter_subscribers table
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert([{ email }]);

    if (error) {
      // Handle unique constraint violation (user already subscribed)
      if (error.code === "23505") {
        return { success: false, error: "You are already subscribed!" };
      }
      
      console.error("Supabase subscription error:", error);
      return { success: false, error: "Failed to subscribe. Please try again." };
    }

    return { success: true };
  } catch (error) {
    console.error("Unexpected subscription error:", error);
    return { success: false, error: "An unexpected error occurred." };
  }
}
