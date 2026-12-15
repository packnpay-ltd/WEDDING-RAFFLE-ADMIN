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
        <div>
          <span className="eyebrow">Osusu</span>
          <h1>Discount registrations</h1>
        </div>
        <span className="mono">{rows.length} registered</span>
      </div>
      {rows.length ? (
        <div className="table-wrap">
          <table className="registration-table">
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
                  <td data-label="Full name">{row.name}</td>
                  <td data-label="Email">{row.email}</td>
                  <td data-label="Phone">{row.phone}</td>
                  <td data-label="Registered (WAT)">
                    {date.format(new Date(row.created))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="panel-body">
          No guests have registered for the discount yet.
        </p>
      )}
    </section>
  );
}
