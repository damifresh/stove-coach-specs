# LEAF Scenarios for Stove Coach Lens

The SPECS competition requires six LEAF verification scenarios. Below are the IDs and brief descriptions. The `run_leaf_scenario` tool will be invoked with each scenario name.

| ID | Description |
|----|-------------|
| LEAF-01 | Verify that the start card appears correctly when the lens loads (no timer, no flash). |
| LEAF-02 | Verify that tapping the **Next** button advances to step 1 ("Heat the pan") and displays the correct title and body text. |
| LEAF-03 | Verify that tapping **Next** again advances to step 2 ("Add the salmon") with correct UI. |
| LEAF-04 | Verify that tapping **Next** on step 2 starts a 60‑second timer ring that depletes radially and updates the meta timer text. |
| LEAF-05 | Verify that when the timer reaches 0 the **Time's up!** flash appears for ~3 seconds. |
| LEAF-06 | Verify that after the final **Next** tap the lens shows the **Done!** screen and the **Next** button is disabled.

Each scenario can be executed via:
```
run_leaf_scenario {scenarioId}
```
The tool will report `PASSED` or `FAILED`.
