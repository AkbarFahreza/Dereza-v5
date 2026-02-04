import { createClient } from "@/utils/supabase/server";
import { Portfolio } from "@/types/database";
import { requestToBodyStream } from "next/dist/server/body-streams";

export async function getInitialData() {
  const supabase = await createClient();

  const [portfoliosRes, partnershipsRes] = await Promise.all([
    supabase
      .from("portfolios")
      .select("*, partnerships(*)")
      .order("created_at", { ascending: false }),
    supabase
      .from("partnerships")
      .select("*")
      .order("name", { ascending: true }),
  ]);

  return {
    portfolios: portfoliosRes.data || [],
    partnerships: partnershipsRes.data || [],
  };
}
