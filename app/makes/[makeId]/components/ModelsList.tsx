import { List, ListItem, ListItemText, Typography } from "@mui/material";
import { makesAndModels } from "../../../../data/makesAndModels";

interface Model {
  id: number;
  modelName: string;
}

export function ModelsList({ makeId }: { makeId: number }) {
  const make = makesAndModels.find((candidate) => candidate.id === makeId);
  const models = (make?.models ?? []) as unknown as Model[];

  if (models.length === 0) {
    return <Typography>No models for this make.</Typography>;
  }

  return (
    <List dense>
      {models.map((model) => (
        <ListItem key={model.id}>
          <ListItemText primary={model.modelName} />
        </ListItem>
      ))}
    </List>
  );
}
