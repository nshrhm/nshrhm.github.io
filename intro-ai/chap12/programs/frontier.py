"""第14回　言葉の抽選と星の光。外部のデータや通信は使いません。"""
import json

# コピーで変更する値。最初は温度だけを 0.5 に変えて比べよう。
TEMPERATURE = 1.0
NOISE = 1


def random_values(seed, size):
    """教材用の擬似乱数。ブラウザーと同じ順番で再現する。"""
    for _ in range(size):
        seed = seed * 16807 % 2147483647
        yield seed / 2147483647


def experiment(temperature, noise):
    if not 0.3 <= temperature <= 2 or not 0 <= noise <= 5:
        raise ValueError("温度は0.3〜2、ばらつきは0〜5です")
    # 元の比率を調整し、合計を1に戻す。
    weights = [p ** (1 / temperature) for p in (.35, .25, .20, .12, .08)]
    probs = [w / sum(weights) for w in weights]
    counts = [0] * 5
    for r in random_values(14, 100):
        for i in range(5):
            if r < sum(probs[:i + 1]):
                counts[i] += 1
                break
    # 3日目から6日ごとに暗くする。観測値は合成データ。
    brightness = []
    for day, u in enumerate(random_values(1401, 30), start=1):
        base = 96 if day % 6 == 3 else 100
        brightness.append(round(base + noise * (2 * u - 1), 6))
    return {"counts": counts, "brightness": brightness}


baseline_result = experiment(TEMPERATURE, NOISE)
if __name__ == "__main__":
    import sys
    if "--json" in sys.argv:
        print(json.dumps(baseline_result))
    else:
        print("散歩・洗濯・公園・布団・家の順（回）", baseline_result["counts"])
        print("1〜30日目の明るさ", baseline_result["brightness"])
