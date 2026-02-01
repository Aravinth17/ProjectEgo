export type NegotiationMessage = {
  id: string;
  content: string;
  sender: "aae" | "user";
  created_at: string;
};

export type ProposalStatus = "pending" | "accepted" | "rejected" | "countered";

export type NegotiationProposal = {
  id: string;
  title: string;
  terms: string;
  status: ProposalStatus;
  created_at: string;
};
