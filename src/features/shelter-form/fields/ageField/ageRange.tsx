import { Col, InputNumber, Row, Slider, Space } from "antd";
import { useEffect, useState } from "react";
import "./AgeRange.css";

interface AgeRangeProps {
  value?: [number, number];
  onChange?: (value: [number, number]) => void;
  onBlur?: () => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

export const AgeRange = ({
  value,
  onChange,
  onBlur,
  min = 0,
  max = 40,
  step = 1,
  disabled,
}: AgeRangeProps) => {
  const [localRange, setLocalRange] = useState<[number, number]>([min, max]);

  useEffect(() => {
    if (value) {
      setLocalRange(value);
    }
  }, [value]);

  const handleRangeChange = (newRange: [number, number]) => {
    setLocalRange(newRange);
    onChange?.(newRange);
    onBlur?.();
  };

  const onSliderChange = (val: number | number[]) => {
    if (disabled) return;
    handleRangeChange(val as [number, number]);
  };

  const onMinChange = (val: number | null) => {
    if (disabled) return;
    const newMin = val ?? localRange[0];
    const clampedMin = Math.min(Math.max(newMin, min), localRange[1]);
    handleRangeChange([clampedMin, localRange[1]]);
  };

  const onMaxChange = (val: number | null) => {
    if (disabled) return;
    const newMax = val ?? localRange[1];
    const clampedMax = Math.max(Math.min(newMax, max), localRange[0]);
    handleRangeChange([localRange[0], clampedMax]);
  };

  const displayValue = value ?? localRange;

  return (
    <div className={`age-range-container ${disabled ? "disabled" : ""}`}>
      <label className="age-range-label">Возраст</label>
      <Row align="middle" className="age-range-row">
        <Col span={16}>
          <Slider
            range
            min={min}
            max={max}
            step={step}
            value={displayValue}
            onChange={onSliderChange}
            disabled={disabled}
            getPopupContainer={(triggerNode) =>
              triggerNode.parentNode as HTMLElement
            }
            tooltip={
              disabled
                ? false
                : {
                    open: false,
                    overlayClassName: "age-range-tooltip",
                  }
            }
          />
        </Col>
        <Col span={8}>
          <Space>
            <InputNumber
              min={min}
              max={displayValue[1]}
              value={displayValue[0]}
              onChange={onMinChange}
              className="age-range-input"
              controls={false}
              disabled={disabled}
            />
            <span className="age-range-separator">—</span>
            <InputNumber
              min={displayValue[0]}
              max={max}
              value={displayValue[1]}
              onChange={onMaxChange}
              className="age-range-input"
              controls={false}
              disabled={disabled}
            />
          </Space>
        </Col>
      </Row>
    </div>
  );
};
