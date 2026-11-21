import { useEffect, useState } from 'react';
import { Button, Stack, Typography } from '@mui/material';
import { OwpFilePickerButton } from '@owp/components';
import { useOwpTranslation } from '@owp/components/hooks';
import { createOwpApiHooks, useFormDataUploadMutation } from '@owp/core/hooks';
import { normalizeFormDataUploadParams } from '@owp/core/utils';
import type { CoreExampleProps } from '../model/types';
import { describeFormData } from '../model/file-transfer';
import { CoreDemo, DemoSection } from '../runtime/Demo';
import { CoreChoice } from '../runtime/Controls';
import { CoreResultTable } from '../runtime/CoreResultTable';

const sampleAccessToken = 'playground-upload-sample';
type PreviewPaths = {
  readonly '/playground-file-preview': {
    readonly post: {
      readonly requestBody: {
        readonly content: { readonly 'multipart/form-data': FormData };
      };
      readonly responses: {
        readonly 200: {
          readonly content: {
            readonly 'application/json': {
              readonly resultCode: string;
              readonly resultData: readonly [];
            };
          };
        };
      };
    };
  };
};
const { useApiMutation } = createOwpApiHooks<PreviewPaths>({
  baseUrl: window.location.origin,
  accessTokenTransport: 'bearer',
  getAccessToken: () => sampleAccessToken,
  successResultCode: 'STATUS_1',
});

export function CoreExample({ onRecord, onData }: CoreExampleProps) {
  const { t } = useOwpTranslation();
  const [fileNameMode, setFileNameMode] = useState<
    '기본값' | 'PAGEID·TABLENAME 사용' | 'ORIGINAL_NAME 지정'
  >('기본값');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [payloadRows, setPayloadRows] = useState<ReturnType<typeof describeFormData>>([]);
  const [normalizedKeys, setNormalizedKeys] = useState<string[]>([]);
  const [requestInfo, setRequestInfo] = useState<{
    readonly usesBearer: boolean;
    readonly hasTokenParameter: boolean;
    readonly multipart: boolean;
  } | null>(null);
  const fileNameFieldName = fileNameMode === 'ORIGINAL_NAME 지정' ? 'ORIGINAL_NAME' : undefined;
  const mutation = useApiMutation('post', '/playground-file-preview', { retry: false });
  const upload = useFormDataUploadMutation({
    fileNameFieldName,
    mutation,
    createVariables: ({ formData }) => ({
      body: formData,
      params: { query: { TOKEN: sampleAccessToken } },
      fetch: async (request: Request) => {
        const rows = describeFormData(await request.formData());
        const info = {
          usesBearer: request.headers.get('Authorization') === `Bearer ${sampleAccessToken}`,
          hasTokenParameter: new URL(request.url).searchParams.has('TOKEN'),
          multipart: !!request.headers.get('Content-Type')?.startsWith('multipart/form-data;'),
        };
        setPayloadRows(rows);
        setRequestInfo(info);
        onRecord('upload.payload.preview', JSON.stringify({ rows, ...info }));
        return Response.json({ resultCode: 'STATUS_1', resultData: [] });
      },
    }),
  });

  useEffect(() => {
    onData({
      selectedFile: selectedFile
        ? { name: selectedFile.name, size: selectedFile.size, type: selectedFile.type }
        : null,
      fileNameMode,
      normalizedKeys,
      payloadRows,
      requestInfo,
    });
  }, [selectedFile, fileNameMode, normalizedKeys, payloadRows, requestInfo, onData]);

  return (
    <CoreDemo
      controls={
        <CoreChoice
          label="파일명 필드 지정 방식"
          value={fileNameMode}
          options={['기본값', 'PAGEID·TABLENAME 사용', 'ORIGINAL_NAME 지정'] as const}
          disabled={mutation.isPending}
          onChange={(value) => {
            setFileNameMode(value);
            setPayloadRows([]);
            setNormalizedKeys([]);
            setRequestInfo(null);
            mutation.reset();
          }}
        />
      }
    >
      <DemoSection
        title="파일 선택과 요청 미리보기"
        description="파일을 추가하면 Core가 구성한 FormData와 Bearer 요청을 확인할 수 있습니다. 예제 전용 fetch가 요청을 받아 로컬 응답을 반환합니다."
      >
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <OwpFilePickerButton
            variant="outlined"
            tabIndex={0}
            accept=""
            disabled={mutation.isPending}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              setSelectedFile(file);
              setPayloadRows([]);
              setNormalizedKeys([]);
              setRequestInfo(null);
              mutation.reset();
              onRecord(
                'upload.file.select',
                JSON.stringify({ name: file.name, size: file.size, type: file.type }),
              );
            }}
            onCancel={() => onRecord('upload.file.cancel', t('파일 선택을 취소했습니다.'))}
          >
            {t('파일 선택')}
          </OwpFilePickerButton>
          <Button
            variant="contained"
            disabled={!selectedFile || mutation.isPending}
            onClick={() => {
              if (!selectedFile) return;
              const params = {
                file: selectedFile,
                category: 'DEMO',
                ...(fileNameMode === 'PAGEID·TABLENAME 사용'
                  ? { PAGEID: 'ITEM', TABLENAME: 'ATTACHMENT' }
                  : {}),
              };
              const normalized = normalizeFormDataUploadParams(params, { fileNameFieldName });
              setNormalizedKeys(Object.keys(normalized));
              upload.uploadFile(params);
            }}
          >
            {t('파일 추가')}
          </Button>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
          {selectedFile
            ? t('선택한 파일: {{name}} · {{size}}바이트 · MIME: {{type}}', {
                name: selectedFile.name,
                size: selectedFile.size,
                type: selectedFile.type || t('알 수 없음'),
              })
            : t('선택한 파일이 없습니다. 파일 선택 버튼으로 로컬 파일을 선택해 주세요.')}
        </Typography>
        {payloadRows.length > 0 && (
          <Typography variant="body2" role="status" aria-live="polite">
            {t('파일을 추가했습니다. 아래 표에서 FormData에 담긴 필드를 확인하세요.')}
          </Typography>
        )}
        {requestInfo && (
          <Typography variant="body2">
            {t(
              'Authorization 헤더 {{bearer}} · URL의 TOKEN {{token}} · multipart {{multipart}}',
              {
                bearer: t(requestInfo.usesBearer ? '확인됨' : '확인되지 않음'),
                token: t(requestInfo.hasTokenParameter ? '확인됨' : '확인되지 않음'),
                multipart: t(requestInfo.multipart ? '확인됨' : '확인되지 않음'),
              },
            )}
          </Typography>
        )}
        {mutation.isError && (
          <Typography role="alert" color="error">
            {t('업로드 요청을 미리 볼 수 없습니다.')}
          </Typography>
        )}
        <Typography variant="body2" color="text.secondary">
          {t(
            'file에는 선택한 파일의 바이너리가 담깁니다. 표에는 파일 내용 대신 이름·크기·MIME을 표시하며, 나머지 행은 함께 전달되는 파일명과 추가 필드입니다.',
          )}
        </Typography>
        <CoreResultTable
          headers={{ field: t('필드'), value: t('값') }}
          rows={payloadRows}
          state={
            payloadRows.length
              ? undefined
              : {
                  kind: 'idle',
                  message: selectedFile
                    ? t('추가 버튼을 눌러 선택한 파일의 FormData를 확인하세요.')
                    : t('파일을 선택한 뒤 추가 버튼을 눌러 주세요.'),
                }
          }
        />
        <Typography variant="body2" color="text.secondary">
          {t(
            '파일명은 기본적으로 FILE_NAME에 담깁니다. 이 예제에서는 PAGEID·TABLENAME을 함께 전달하면 ITEM_ATTACHMENT를, 파일명 필드를 지정하면 ORIGINAL_NAME을 사용합니다.',
          )}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {t(
            '실제 업로드에서는 예제 전용 fetch를 제거하고 앱의 업로드 API 경로를 지정합니다. 브라우저가 multipart boundary를 설정하도록 Content-Type은 직접 지정하지 않습니다.',
          )}
        </Typography>
      </DemoSection>
    </CoreDemo>
  );
}
