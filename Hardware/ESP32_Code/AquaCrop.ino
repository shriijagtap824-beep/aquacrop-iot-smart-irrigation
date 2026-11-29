
/*
  PROJECT: AquaCrop
  TEAM: NEXORA

  Controller: ESP32 DevKit V1

  Analog sensor inputs:
  pH       -> GPIO 34
  EC       -> GPIO 35
  TDS      -> GPIO 32
  Turbidity-> GPIO 33

  This is an initial ADC testing program.
  Actual sensor calibration will be added later.
*/

#define PH_PIN 34
#define EC_PIN 35
#define TDS_PIN 32
#define TURBIDITY_PIN 33

#define ADC_MAX 4095.0
#define ADC_REFERENCE 3.3

// Read average analog value to reduce noise
int readAverage(int pin) {
  long total = 0;

  for (int i = 0; i < 20; i++) {
    total += analogRead(pin);
    delay(10);
  }

  return total / 20;
}

// Convert ADC value into approximate voltage
float readVoltage(int pin) {
  int rawValue = readAverage(pin);

  return (rawValue / ADC_MAX) * ADC_REFERENCE;
}

void setup() {
  Serial.begin(115200);

  analogReadResolution(12);

  analogSetPinAttenuation(PH_PIN, ADC_11db);
  analogSetPinAttenuation(EC_PIN, ADC_11db);
  analogSetPinAttenuation(TDS_PIN, ADC_11db);
  analogSetPinAttenuation(TURBIDITY_PIN, ADC_11db);

  Serial.println();
  Serial.println("================================");
  Serial.println("       AQUACROP SYSTEM");
  Serial.println("       TEAM NEXORA");
  Serial.println("================================");

  delay(1000);
}

void loop() {

  int phRaw = readAverage(PH_PIN);
  int ecRaw = readAverage(EC_PIN);
  int tdsRaw = readAverage(TDS_PIN);
  int turbidityRaw = readAverage(TURBIDITY_PIN);

  float phVoltage = (phRaw / ADC_MAX) * ADC_REFERENCE;
  float ecVoltage = (ecRaw / ADC_MAX) * ADC_REFERENCE;
  float tdsVoltage = (tdsRaw / ADC_MAX) * ADC_REFERENCE;
  float turbidityVoltage =
      (turbidityRaw / ADC_MAX) * ADC_REFERENCE;

  Serial.println("\n----- WATER QUALITY DATA -----");

  Serial.print("pH Sensor Raw: ");
  Serial.print(phRaw);
  Serial.print(" | Voltage: ");
  Serial.print(phVoltage, 3);
  Serial.println(" V");

  Serial.print("EC Sensor Raw: ");
  Serial.print(ecRaw);
  Serial.print(" | Voltage: ");
  Serial.print(ecVoltage, 3);
  Serial.println(" V");

  Serial.print("TDS Sensor Raw: ");
  Serial.print(tdsRaw);
  Serial.print(" | Voltage: ");
  Serial.print(tdsVoltage, 3);
  Serial.println(" V");

  Serial.print("Turbidity Raw: ");
  Serial.print(turbidityRaw);
  Serial.print(" | Voltage: ");
  Serial.print(turbidityVoltage, 3);
  Serial.println(" V");

  Serial.println("------------------------------");

  delay(2000);
}
