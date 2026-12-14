// S6
import { DashboardTemplate } from '../components/templates/DashboardTemplate';
import { DashboardWelcome } from '../components/organisms/DashboardWelcome';

export function FirstVisitDashboardScreen() {
  return <DashboardTemplate><DashboardWelcome onAddUsers={() => undefined} /></DashboardTemplate>;
}
