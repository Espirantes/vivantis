const ZEBRA_BROWSER_PRINT_URL = 'http://localhost:9100';

interface ZebraDevice {
  name: string;
  uid: string;
  connection: string;
  deviceType: string;
}

export interface ZebraStatus {
  available: boolean;
  device: ZebraDevice | null;
  error?: string;
}

/**
 * Check if Zebra Browser Print agent is running and get default device.
 */
export async function getZebraStatus(): Promise<ZebraStatus> {
  try {
    const response = await fetch(`${ZEBRA_BROWSER_PRINT_URL}/available`, {
      method: 'GET',
    });

    if (!response.ok) {
      return { available: false, device: null, error: 'Agent not responding' };
    }

    // Get default printer
    const deviceResponse = await fetch(`${ZEBRA_BROWSER_PRINT_URL}/default?type=printer`, {
      method: 'GET',
    });

    if (!deviceResponse.ok) {
      return { available: true, device: null, error: 'No default printer found' };
    }

    const device: ZebraDevice = await deviceResponse.json();
    return { available: true, device };
  } catch {
    return {
      available: false,
      device: null,
      error: 'Zebra Browser Print is not running. Install it from zebra.com or use PDF download.',
    };
  }
}

/**
 * Send ZPL to the Zebra printer via Browser Print.
 */
export async function printZpl(zpl: string, deviceUid?: string): Promise<{ success: boolean; error?: string }> {
  try {
    const url = deviceUid
      ? `${ZEBRA_BROWSER_PRINT_URL}/write?uid=${deviceUid}`
      : `${ZEBRA_BROWSER_PRINT_URL}/write`;

    const response = await fetch(url, {
      method: 'POST',
      body: zpl,
    });

    if (!response.ok) {
      return { success: false, error: `Print failed: ${response.statusText}` };
    }

    return { success: true };
  } catch {
    return { success: false, error: 'Failed to communicate with Zebra printer' };
  }
}
