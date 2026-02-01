export type TripOption = {
  id: string;
  label: string;
  description: string;
};

export type MultipartyVote = {
  id: string;
  option_id: string;
  voter_id: string | null;
  session_id: string | null;
  created_at: string;
};
