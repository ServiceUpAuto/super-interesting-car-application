import Link from "next/link";
import { Box, Stack, Typography } from "@mui/material";
import { makesAndModels } from "../../../data/makesAndModels";
import { ModelsList } from "./components/ModelsList";

export default async function MakePage({
  params,
}: {
  params: Promise<{ makeId: string }>;
}) {
  const { makeId } = await params;
  const make = makesAndModels.find((candidate) => candidate.id === Number(makeId));

  if (!make) {
    return <Typography variant="h1">Make not found</Typography>;
  }

  const largestMake = makesAndModels.sort(
    (a, b) => b.models.length - a.models.length,
  )[0];

  const otherMakes = makesAndModels
    .filter((candidate) => candidate.id !== make.id)
    .slice(0, 5);

  return (
    <>
      <Typography variant="h1">{make.name}</Typography>
      <Box mt={2}>
        <Typography>
          {make.name} produces {make.models.length} models. The make with the
          most models is {largestMake.name}.
        </Typography>
      </Box>
      <ModelsList makeId={make.id} />
      <Box mt={4}>
        <Typography variant="h6">A few other makes</Typography>
        <Stack spacing={1} mt={1}>
          {otherMakes.map((candidate) => (
            <Link key={candidate.id} href={`/makes/${candidate.id}`}>
              {candidate.name}
            </Link>
          ))}
        </Stack>
      </Box>
    </>
  );
}
