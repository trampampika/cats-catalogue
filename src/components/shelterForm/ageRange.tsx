import { Col, InputNumber, Row, Slider, Space } from "antd";
import { useEffect, useState } from "react";

interface AgeRangeProps {
  value?: [number, number];      // ✅ значение из react-hook-form
  onChange?: (value: [number, number]) => void; // ✅ обработчик для формы
  onBlur?: () => void;
  min?: number;
  max?: number;
  step?: number;
}

export const AgeRange = ({
  value,
  onChange,
  onBlur,
  min = 0,
  max = 40,
  step = 1,
}: AgeRangeProps) => {
  // Локальное состояние для визуала, инициализируется из value или дефолтом
  const [localRange, setLocalRange] = useState<[number, number]>([min, max]);

  // ✅ Синхронизация: если пришло новое значение из формы — обновляем локальное
  useEffect(() => {
    if (value) {
      setLocalRange(value);
    }
  }, [value]);

  // ✅ Единый обработчик изменений — уведомляет форму и обновляет локальное состояние
  const handleRangeChange = (newRange: [number, number]) => {
    setLocalRange(newRange);
    onChange?.(newRange); // 🔥 ключевой момент: сообщаем форме об изменении
    onBlur?.();
  };

  const onSliderChange = (val: number | number[]) => {
    handleRangeChange(val as [number, number]);
  };

  const onMinChange = (val: number | null) => {
    const newMin = val ?? localRange[0];
    const clampedMin = Math.min(Math.max(newMin, min), localRange[1]);
    handleRangeChange([clampedMin, localRange[1]]);
  };

  const onMaxChange = (val: number | null) => {
    const newMax = val ?? localRange[1];
    const clampedMax = Math.max(Math.min(newMax, max), localRange[0]);
    handleRangeChange([localRange[0], clampedMax]);
  };

  // ✅ Используем value из пропсов, если есть, иначе — локальное состояние
  const displayValue = value ?? localRange;

  return (
    <div style={{ width: "30%", padding: "4px 0" }}>
      <label>Возраст</label>
      <Row align="middle" style={{ padding: "20px 0", gap: "1px", width: 200, height: 90 }}>
        <Col span={16}>
          <Slider
            range
            min={min}
            max={max}
            step={step}
            value={displayValue}
            onChange={onSliderChange}
            tooltip={{
              open: true,
              overlayInnerStyle: {
                backgroundColor: "#0ea4e9",
                color: "#fff",
                fontSize: "13px",
                padding: "2px 5px",
                borderRadius: "6px",
                textAlign: "center",
                minHeight: "2px",
                height: "25px",
              },
            }}
          />
        </Col>
        <Col span={8}>
          <Space>
            <InputNumber
              min={min}
              max={displayValue[1]}
              value={displayValue[0]}
              onChange={onMinChange}
              style={{ width: 40, height: 25 }}
              controls={false}
            />
            <span style={{ color: "#6b5757", margin: "0 9px" }}>—</span>
            <InputNumber
              min={displayValue[0]}
              max={max}
              value={displayValue[1]}
              onChange={onMaxChange}
              style={{ width: 40, height: 25 }}
              controls={false}
            />
          </Space>
        </Col>
      </Row>
    </div>
  );
};