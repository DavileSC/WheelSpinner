import React, { useMemo } from 'react';
import { View, StyleSheet, Pressable, Animated, Easing } from 'react-native';
import Svg, { G, Path, Circle, Text as SvgText, Polygon } from 'react-native-svg';
import { normalizeOptions, targetRotationForIndex } from '../utils/wheel';
import type { WheelOption } from '../types';

const SIZE = 300;
const R = SIZE / 2;

function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}
function arcPath(cx: number, cy: number, r: number, start: number, end: number) {
  const startPt = polarToCartesian(cx, cy, r, end);
  const endPt = polarToCartesian(cx, cy, r, start);
  const largeArc = end - start <= Math.PI ? 0 : 1;
  return `M ${cx} ${cy} L ${startPt.x} ${startPt.y} A ${r} ${r} 0 ${largeArc} 0 ${endPt.x} ${endPt.y} Z`;
}

export type WheelProps = {
  options: WheelOption[];
  onFinish: (picked: WheelOption, pickedIndex: number) => void;
};

export const Wheel: React.FC<WheelProps> = ({ options, onFinish }) => {
  const data = useMemo(() => normalizeOptions(options), [options]);
  const anim = React.useRef(new Animated.Value(0)).current;

  // Rueda: rotación en grados para la View
  const rotation = anim.interpolate({
    inputRange: [0, 2 * Math.PI],
    outputRange: ['0deg', '360deg'],
  });

  // Offset de rotación en radianes (se actualiza en cada frame)
  const [offset, setOffset] = React.useState(0);
  React.useEffect(() => {
    const id = anim.addListener(({ value }) => {
      const twoPI = Math.PI * 2;
      const norm = ((value % twoPI) + twoPI) % twoPI;
      setOffset(norm);
    });
    return () => anim.removeListener(id);
  }, [anim]);

  const spin = React.useCallback(() => {
    if (data.length === 0) return;
    const targetIndex = Math.floor(Math.random() * data.length);
    const toValue = targetRotationForIndex(targetIndex, data.length, 6); // rad

    anim.setValue(0);
    Animated.timing(anim, {
      toValue,
      duration: 4200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true, // la rueda rota en nativo; el listener nos da el valor para textos
    }).start(() => {
      setTimeout(() => onFinish(data[targetIndex], targetIndex), 150);
    });
  }, [anim, data, onFinish]);

  const segAngle = (2 * Math.PI) / Math.max(1, data.length);

  // Hub + flecha (estilo “Spin”)
  const RING_RADIUS = R * 0.17;
  const RING_WIDTH = 6;
  const HUB_RADIUS = RING_RADIUS - RING_WIDTH / 2 - 2;
  const POINTER_LEN = HUB_RADIUS * 0.55;
  const POINTER_BASE = HUB_RADIUS * 0.9;

  return (
    <View style={styles.container}>
      <Pressable onPress={spin}>
        <View style={{ width: SIZE, height: SIZE }}>
          {/* Capa 1: COLORES (gira) */}
          <Animated.View style={[StyleSheet.absoluteFillObject, { transform: [{ rotate: rotation }] }]}>
            <Svg width={SIZE} height={SIZE}>
              <G>
                {data.map((opt, i) => {
                  const start = i * segAngle - Math.PI / 2;
                  const end = start + segAngle;
                  const path = arcPath(R, R, R, start, end);
                  return (
                    <Path key={opt.id} d={path} fill={opt.color || '#ccc'} stroke="#fff" strokeWidth={2} />
                  );
                })}
              </G>
            </Svg>
          </Animated.View>

          {/* Capa 2: TEXTOS (no giran; se reposicionan con el offset) + HUB + FLECHA */}
          <Svg width={SIZE} height={SIZE} style={StyleSheet.absoluteFillObject} pointerEvents="none">
            {/* Textos centrados de cada segmento (SIEMPRE visibles) */}
            {data.map((opt, i) => {
              // Ángulo del CENTRO del segmento i:
              // base = i*seg + seg/2 - 90º, y le sumamos el offset actual de la rueda
              const angle = i * segAngle + segAngle / 2 - Math.PI / 2 + offset;
              const pos = polarToCartesian(R, R, R * 0.65, angle);
              return (
                <SvgText
                  key={opt.id}
                  x={pos.x}
                  y={pos.y}
                  fontSize={13}
                  fontWeight="600"
                  fill="#ffffff"
                  textAnchor="middle"
                  alignmentBaseline="middle"
                >
                  {opt.label}
                </SvgText>
              );
            })}

            {/* Hub y flecha */}
            <Circle cx={R} cy={R} r={RING_RADIUS} fill="transparent" stroke="#ffffff" strokeWidth={RING_WIDTH} />
            <Circle cx={R} cy={R} r={HUB_RADIUS} fill="#111111" />
            <Polygon
              points={`${R},${R - HUB_RADIUS - POINTER_LEN} ${R - POINTER_BASE / 2},${R - HUB_RADIUS + 1} ${R + POINTER_BASE / 2},${R - HUB_RADIUS + 1}`}
              fill="#111111"
            />
            <SvgText x={R} y={R + 2} fontSize={16} fontWeight="700" fill="#ffffff" textAnchor="middle" alignmentBaseline="middle">
              Gira
            </SvgText>
          </Svg>
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
});
