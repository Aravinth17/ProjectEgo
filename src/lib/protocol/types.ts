export type ConsentStatus = "pending" | "approved" | "declined";

export type AaeConsent = {
  id: string;
  requester_id: string | null;
  session_id: string | null;
  recipient_email: string | null;
  purpose: string;
  status: ConsentStatus;
  created_at: string;
};

export type AaeProtocolMessage = {
  id: string;
  consent_id: string;
  sender: "aae" | "counterparty";
  message: string;
  created_at: string;
};
