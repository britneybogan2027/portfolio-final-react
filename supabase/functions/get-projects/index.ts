
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Content-Type": "application/json",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  if (req.method !== "GET") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: corsHeaders }
    );
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!
    );

    const { data, error } = await supabase
      .from("projects")
      .select("id, title, description, technologies, category")
      .order("id", { ascending: true });

    if (error) {
      throw error;
    }

    return new Response(
      JSON.stringify({ projects: data }),
      { status: 200, headers: corsHeaders }
    );
  } catch (error) {
    console.error("Error retrieving projects:", error);

    return new Response(
      JSON.stringify({
        error: "Unable to retrieve projects",
      }),
      { status: 500, headers: corsHeaders }
    );
  }
});
