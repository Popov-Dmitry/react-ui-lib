import { Grid } from "@/components/ui/grid";
import React from "react";

export const GridDemo = () => {
  return (
    <div className="min-h-[100vh] flex flex-col gap-5 items-center p-4">
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Grid</div>
        <Grid.System debug guideWidth={1} unstable_useContainer>
          <Grid columns={5} height="preserve-aspect-ratio" rows={2} />
        </Grid.System>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Basic grid</div>
        <Grid.System guideWidth={1} unstable_useContainer>
          <Grid columns={3} rows={2}>
            <Grid.Cell>1</Grid.Cell>
            <Grid.Cell>2</Grid.Cell>
            <Grid.Cell>3</Grid.Cell>
            <Grid.Cell>4</Grid.Cell>
            <Grid.Cell>5</Grid.Cell>
            <Grid.Cell>6</Grid.Cell>
          </Grid>
        </Grid.System>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Responsive Grid</div>
        <Grid.System unstable_useContainer>
          <Grid columns={{ sm: 1, md: 2, lg: 3 }} rows={{ sm: 6, md: 3, lg: 2 }}>
            <Grid.Cell>1</Grid.Cell>
            <Grid.Cell>2</Grid.Cell>
            <Grid.Cell>3</Grid.Cell>
            <Grid.Cell>4</Grid.Cell>
            <Grid.Cell>5</Grid.Cell>
            <Grid.Cell>6</Grid.Cell>
          </Grid>
        </Grid.System>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Grid with hidden row guides</div>
        <Grid.System unstable_useContainer>
          <Grid
            columns={12}
            height="preserve-aspect-ratio"
            hideGuides="row"
            rows={3}
          />
        </Grid.System>
      </div>
      <div className="flex flex-col gap-2 w-3/4">
        <div className="font-bold text-xl dark:text-white">Grid with hidden column guides</div>
        <Grid.System unstable_useContainer>
          <Grid
            columns={12}
            height="preserve-aspect-ratio"
            hideGuides="column"
            rows={3}
          />
        </Grid.System>
      </div>
    </div>
  );
};