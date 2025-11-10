import DocumentScanner from 'react-native-document-scanner-plugin';

type ScanOpts = NonNullable<Parameters<typeof DocumentScanner.scanDocument>[0]>;
type DSResponseType = ScanOpts['responseType'];

export async function scanDocument(options?: Partial<ScanOpts>) {
  const { responseType = 'imageFilePath' as DSResponseType, ...rest } = options ?? {};

  const res = await DocumentScanner.scanDocument({
    responseType,
    ...rest,
  } as ScanOpts);

  if (res?.status === 'cancel') return null;
  return res?.scannedImages?.[0] ?? null;
}
