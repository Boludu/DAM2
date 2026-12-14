// S3, E1, E2, E3, E4, E5, E7
import type { UserDraft, UserFieldErrors } from '../types/users';
import { StatusBanner } from '../components/molecules/StatusBanner';
import { StoryPageTemplate } from '../components/templates/StoryPageTemplate';
import { UserForm } from '../components/organisms/UserForm';

type Props = {
  values: UserDraft;
  errors: UserFieldErrors;
  groups: string[];
  loading: boolean;
  saveError: boolean;
  onChange: <K extends keyof UserDraft>(field: K, value: UserDraft[K]) => void;
  onBack: () => void;
  onSubmit: () => void;
};

export function AddUserScreen({ values, errors, groups, loading, saveError, onChange, onBack, onSubmit }: Props) {
  return (
    <StoryPageTemplate title="Add user" onBack={onBack}>
      {saveError ? <StatusBanner tone="error" message="We could not save the user. Try again." actionLabel="Try again" onAction={onSubmit} /> : null}
      <UserForm values={values} errors={errors} groups={groups} loading={loading} onChange={onChange} onCancel={onBack} onSubmit={onSubmit} />
    </StoryPageTemplate>
  );
}
