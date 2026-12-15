import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";

type Registration = {
  id: number;
  name: string;
  email: string;
  phone: string;
  created: string;
};

export async function Registrations() {
  const token = (await cookies()).get("raffle_admin")?.value;
  if (!token) redirect("/login");
  let rows: Registration[];
  try {
    rows = await api("/admin/osusu-registrations", undefined, token);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) redirect("/login");
    throw error;
  }

  const date = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  });

  return (
    <section className="panel">
      <div className="panel-head row between">
        <h1>Osusu discount registrations</h1>
        <span className="mono">{rows.length} registered</span>
      </div>
      {rows.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Full name</th>
                <th>Email address</th>
                <th>Phone number</th>
                <th>Registered (WAT)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.name}</td>
                  <td>{row.email}</td>
                  <td>{row.phone}</td>
                  <td>{date.format(new Date(row.created))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="panel-body">No guests have registered for the discount yet.</p>
      )}
    </section>
  );
}
