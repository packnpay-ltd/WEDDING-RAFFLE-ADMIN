import type { DashboardData } from "../types";
import { ActionForm } from "@/components/ui/action-form";
import { Input } from "@/components/ui/input";
import { mutate } from "../actions/raffle.actions";
export function SettingsSection({ data }: { data: DashboardData }) {
  return (
    <section className="panel section" id="settings">
      <div className="panel-head">
        <span className="eyebrow">The evening</span>
        <h2>Wedding and draw settings.</h2>
      </div>
      <div className="panel-body">
        <ActionForm action={mutate} label="Save settings">
          <input type="hidden" name="kind" value="settings" />
          <label>
            Couple’s names
            <Input name="names" defaultValue={data.settings.names} required />
          </label>
          <label>
            Wedding date
            <Input
              name="date"
              defaultValue={data.settings.date}
              placeholder="e.g. December 20, 2026"
            />
          </label>
          <label>
            Duplicate-entry rule
            <select
              name="duplicateRule"
              defaultValue={data.settings.duplicateRule}
            >
              <option value="either">Match email or phone (recommended)</option>
              <option value="email">Match email only</option>
              <option value="phone">Match phone only</option>
              <option value="none">Allow repeat entries</option>
            </select>
          </label>
          <label className="check">
            <input
              type="checkbox"
              name="registrationOpen"
              defaultChecked={!!data.settings.registrationOpen}
            />{" "}
            Registration open
          </label>
          <label className="check">
            <input
              type="checkbox"
              name="excludeWinners"
              defaultChecked={!!data.settings.excludeWinners}
            />{" "}
            Exclude previous winners from future draws
          </label>
        </ActionForm>
      </div>
      <div className="panel-body border-t border-red-200 bg-red-50/50">
        <h3 className="text-2xl text-red-900">Reset the draw</h3>
        <p>
          Permanently delete all guest entries, prizes and winners, including
          pending draws and collection records. Ticket numbering restarts at
          R-0001. This cannot be undone.
        </p>
        <p className="quiet">
          Admin accounts, wedding settings, registration status, Osusu discounts
          and audit history are kept.
        </p>
        <ActionForm action={mutate} label="Reset draw and delete data">
          <input type="hidden" name="kind" value="reset-draw" />
          <input type="hidden" name="entries" value={data.entries.length} />
          <input type="hidden" name="prizes" value={data.prizes.length} />
          <input type="hidden" name="draws" value={data.draws.length} />
          <label className="check">
            <input type="checkbox" name="confirmed" required />I confirm
            deletion of all entries ({data.entries.length}), prizes (
            {data.prizes.length}) and draws ({data.draws.length}).
          </label>
          <label>
            Confirm your admin password
            <Input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={256}
            />
          </label>
        </ActionForm>
      </div>
    </section>
  );
}
