import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Button, Stack, TextField } from '@mui/material';
import { OwpDialog, OwpFieldTable } from '@owp/components';
import { OwpDialogsProvider, useFeedback } from '@owp/components/feedback';
import { OwpUiProvider } from '@owp/core/contexts';

import { useOwpDialogs, useOwpTranslation } from '@owp/components/hooks';
import type { DialogProps } from '@owp/components/types';
import type { CoreExampleProps } from '../model/types';
import { CoreChoice, CoreToggle } from '../runtime/Controls';
import { CoreDemo, DemoSection } from '../runtime/Demo';

type EditItemPayload = {
  readonly name: string;
  readonly protectChanges: boolean;
};

const modes = [
  '왼쪽 위',
  '두 Provider 비교',
  'Snackbar 비활성',
  'OwpDialogsProvider 단독',
] as const;
type FeedbackMode = (typeof modes)[number];

export function EditItemDialog({ open, onClose, payload }: DialogProps<EditItemPayload, string>) {
  const { t } = useOwpTranslation();
  const { notify } = useFeedback();
  const id = useId();
  const [name, setName] = useState(payload.name);

  return (
    <>
      <OwpDialog
        title={<span id={id}>{t('항목 편집')}</span>}
        aria-labelledby={id}
        maxWidth="sm"
        submitOnConfirm
        confirmText={t('저장')}
        cancelText={t('닫기')}
        onClose={() => void onClose()}
        onSubmit={(event) => {
          event.preventDefault();
          const value = name.trim();
          if (value) void onClose(value);
        }}
        open={open}
        isDirty={payload.protectChanges && name !== payload.name}
      >
        <div className="core-field">
          <TextField
            autoFocus
            required
            fullWidth
            size="small"
            label={t('항목명')}
            value={name}
            onChange={(event) => setName(event.target.value)}
            slotProps={{ htmlInput: { maxLength: 80 } }}
          />
          <Button
            type="button"
            size="small"
            onClick={() => notify(t('편집 창 안에서 보낸 알림입니다. ({{name}})', { name }))}
          >
            {t('창 안에서 알림')}
          </Button>
        </div>
      </OwpDialog>
    </>
  );
}

function FeedbackButtons({ scope }: { readonly scope: 'A' | 'B' }) {
  const { t } = useOwpTranslation();
  const { notify } = useFeedback();
  const notified = useRef(false);

  useEffect(() => {
    if (notified.current) return;
    notified.current = true;
    notify(t('{{scope}} 영역의 첫 알림', { scope }));
  }, [notify, scope, t]);

  return (
    <Button onClick={() => notify(t('{{scope}} 영역에서 보낸 알림', { scope }))}>
      {t('{{scope}} 영역 알림 보내기', { scope })}
    </Button>
  );
}

function Editor({
  protectChanges,
  mode,
  onRecord,
  onData,
}: CoreExampleProps & { readonly protectChanges: boolean; readonly mode: FeedbackMode }) {
  const { t } = useOwpTranslation();
  const dialogs = useOwpDialogs();
  const [savedName, setSavedName] = useState('Item A');
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    onData({ protectChanges, editing, savedName, mode });
  }, [protectChanges, editing, savedName, mode, onData]);

  async function openEditor() {
    setEditing(true);
    onRecord('open', savedName);
    try {
      const result = await dialogs.open(EditItemDialog, { name: savedName, protectChanges });
      if (result !== undefined) {
        setSavedName(result);
        onRecord('save', result);
      } else {
        onRecord('close', t('편집 창을 닫았습니다.'));
      }
    } finally {
      setEditing(false);
    }
  }

  return (
    <Stack spacing={1}>
      <Button variant="outlined" disabled={editing} onClick={() => void openEditor()}>
        {t('편집 창 열기')}
      </Button>
      <OwpFieldTable
        layout={[[{ title: t('저장된 항목명'), key: 'name' }]]}
        data={{ name: savedName }}
        titleWidth={120}
      />
    </Stack>
  );
}

function FeedbackScope({
  mode,
  scope,
  children,
}: {
  readonly mode: FeedbackMode;
  readonly scope: 'A' | 'B';
  readonly children?: ReactNode;
}) {
  const content = (
    <>
      <FeedbackButtons scope={scope} />
      {children}
    </>
  );
  if (mode === 'OwpDialogsProvider 단독') return <OwpDialogsProvider>{content}</OwpDialogsProvider>;

  return (
    <OwpUiProvider
      providers={{ snackbar: mode !== 'Snackbar 비활성', pageLeaveGuard: false }}
      snackbarProviderProps={{
        anchorOrigin:
          scope === 'A'
            ? { vertical: 'top', horizontal: 'left' }
            : { vertical: 'bottom', horizontal: 'right' },
      }}
      features={{
        accessTokenGuard: false,
        commonCodes: false,
        queryCancellation: false,
        dialogRouteSync: false,
        pageLockLoading: false,
        autoLogout: false,
      }}
    >
      {content}
    </OwpUiProvider>
  );
}

export function CoreExample(props: CoreExampleProps) {
  const { t } = useOwpTranslation();
  const [protectChanges, setProtectChanges] = useState(true);
  const [mode, setMode] = useState<FeedbackMode>('왼쪽 위');
  const [version, setVersion] = useState(0);

  return (
    <CoreDemo
      controls={
        <>
          <CoreChoice label="알림 Provider" value={mode} options={modes} onChange={setMode} />
          <Button onClick={() => setVersion((previous) => previous + 1)}>
            {t('Provider 다시 마운트')}
          </Button>
          <CoreToggle
            label="미저장 변경 확인"
            value={protectChanges}
            onChange={setProtectChanges}
          />
        </>
      }
    >
      <DemoSection>
        <FeedbackScope key={`A-${mode}-${version}`} scope="A" mode={mode}>
          <Editor {...props} protectChanges={protectChanges} mode={mode} />
        </FeedbackScope>
        {mode === '두 Provider 비교' && (
          <FeedbackScope key={`B-${version}`} scope="B" mode={mode} />
        )}
      </DemoSection>
    </CoreDemo>
  );
}
