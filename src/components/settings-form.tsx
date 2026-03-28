"use client";

import { useState } from "react";

type SettingsView = {
  discordApplicationId: string;
  discordPublicKey: string;
  defaultGuildId: string;
  secrets: {
    botTokenConfigured: boolean;
    botTokenPreview: string | null;
    clientSecretConfigured: boolean;
    clientSecretPreview: string | null;
  };
  botStatus: string;
};

export function SettingsForm({ initialData }: { initialData: SettingsView }) {
  const [formState, setFormState] = useState({
    discordApplicationId: initialData.discordApplicationId,
    discordPublicKey: initialData.discordPublicKey,
    discordBotToken: "",
    discordClientSecret: "",
    defaultGuildId: initialData.defaultGuildId
  });
  const [status, setStatus] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setStatus(null);

    const response = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formState)
    });

    const payload = (await response.json()) as { message?: string };

    setStatus(payload.message ?? "Settings saved.");
    setIsSaving(false);
    setFormState((current) => ({
      ...current,
      discordBotToken: "",
      discordClientSecret: ""
    }));
  }

  return (
    <form className="panel stack" onSubmit={handleSubmit}>
      <div className="panel-header">
        <div>
          <p className="section-kicker">Startup Credentials</p>
          <h3>Secure bot configuration</h3>
        </div>
        <span className={`status-pill status-${initialData.botStatus}`}>{initialData.botStatus}</span>
      </div>

      <label className="field">
        <span>Discord Application ID</span>
        <input
          required
          value={formState.discordApplicationId}
          onChange={(event) =>
            setFormState((current) => ({
              ...current,
              discordApplicationId: event.target.value
            }))
          }
        />
      </label>

      <label className="field">
        <span>Discord Public Key</span>
        <input
          required
          value={formState.discordPublicKey}
          onChange={(event) =>
            setFormState((current) => ({
              ...current,
              discordPublicKey: event.target.value
            }))
          }
        />
      </label>

      <label className="field">
        <span>Discord Bot Token</span>
        <input
          type="password"
          placeholder={initialData.secrets.botTokenPreview ?? "Paste a new bot token"}
          value={formState.discordBotToken}
          onChange={(event) =>
            setFormState((current) => ({
              ...current,
              discordBotToken: event.target.value
            }))
          }
        />
      </label>

      <label className="field">
        <span>Discord Client Secret</span>
        <input
          type="password"
          placeholder={initialData.secrets.clientSecretPreview ?? "Optional OAuth client secret"}
          value={formState.discordClientSecret}
          onChange={(event) =>
            setFormState((current) => ({
              ...current,
              discordClientSecret: event.target.value
            }))
          }
        />
      </label>

      <label className="field">
        <span>Default Guild ID</span>
        <input
          placeholder="Optional development guild for command registration"
          value={formState.defaultGuildId}
          onChange={(event) =>
            setFormState((current) => ({
              ...current,
              defaultGuildId: event.target.value
            }))
          }
        />
      </label>

      <div className="inline-note">
        <span>{initialData.secrets.botTokenConfigured ? "Bot token saved" : "Bot token missing"}</span>
        <span>
          {initialData.secrets.clientSecretConfigured ? "Client secret saved" : "Client secret optional"}
        </span>
      </div>

      <div className="actions">
        <button className="primary-button" type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save credentials"}
        </button>
        {status ? <p className="form-status">{status}</p> : null}
      </div>
    </form>
  );
}
