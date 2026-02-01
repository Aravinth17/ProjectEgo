export type Dispute = {
  id: string;
  title: string;
  description: string | null;
  status: "draft" | "active" | "resolved";
  created_at: string;
};
