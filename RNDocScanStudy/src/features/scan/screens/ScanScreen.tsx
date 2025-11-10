import Button from '@app/components/Button';
import Screen from '@app/components/Screen';
import { ensureCameraPermission } from '@shared/hooks/usePermissions';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, Text, View } from 'react-native';
import ScanPreview from '../components/ScanPreview';
import { scanDocument } from '../services/documentScan';
import { useScanStore } from '../store/scanStore';

export default function ScanScreen() {
  const { uri, setUri } = useScanStore();
  const [busy, setBusy] = useState(false);

  const start = useCallback(async () => {
    const ok = await ensureCameraPermission();
    if (!ok) { Alert.alert('Permissão', 'A câmera é necessária.'); return; }
    try {
      setBusy(true);
      const result = await scanDocument({ croppedImageQuality: 100 });
      if (result) setUri(result);
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Falha ao escanear o documento.');
    } finally {
      setBusy(false);
    }
  }, [setUri]);

  useEffect(() => { start(); }, [start]);

  return (
    <Screen>
      {uri ? (
        <>
          <ScanPreview uri={uri} />
          <View style={{ height: 12 }} />
          <Button label="Escanear novamente" onPress={() => { setUri(null); start(); }} />
          <View style={{ height: 8 }} />
          <Button label={busy ? 'Processando...' : 'Usar esta imagem'} onPress={() => Alert.alert('OK', 'Aqui você envia/salva.')} />
        </>
      ) : (
        <>
          <Text style={{ marginBottom: 12 }}>
            O scanner será aberto. Se fechar ou cancelar, toque no botão abaixo.
          </Text>
          <Button label={busy ? 'Abrindo...' : 'Reabrir scanner'} onPress={start} />
        </>
      )}
    </Screen>
  );
}
