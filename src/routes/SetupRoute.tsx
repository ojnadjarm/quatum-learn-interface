import { SetupChecklist } from '../stages/setup/SetupChecklist';

/** [VIEW /setup] Setup — 5 task cards + evidence logging + SEAL gate. */
export function SetupRoute() {
  return <SetupChecklist />;
}
