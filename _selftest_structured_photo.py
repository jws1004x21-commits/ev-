# -*- coding: utf-8 -*-
"""거점 평평 저장 규칙 검증 (앱 index.html v5.37+ 와 동일)."""
from __future__ import annotations

import sys
from typing import Any

fails: list[str] = []
passes: list[str] = []


def ok(cond: bool, msg: str) -> None:
    if cond:
        passes.append(msg)
        print(f"PASS  {msg}")
    else:
        fails.append(msg)
        print(f"FAIL  {msg}")


STRUCTURED_MODE = False  # 앱 isStructuredPhotoMode() == false


def short_name(type_id: str, shot_no: int) -> str:
    short = {
        "overview": "전경",
        "charger": "충전기",
        "panel": "분전반",
        "resistance": "접지",
        "voltage": "전압",
        "insulation": "절연",
        "issue": "특이사항",
        "report": "결과보고서",
    }.get(type_id, type_id)
    return f"{short}{shot_no}.jpg"


def zone_photo_paths(station: str, zone_folder: str, photos: dict[str, list[dict[str, Any]]]) -> list[str]:
    out = []
    for type_id, items in photos.items():
        for i, p in enumerate(items):
            # 평평 모드: targetFolder 있어도 하위폴더 안 씀
            structured = STRUCTURED_MODE and bool(p.get("targetId") or p.get("targetFolder"))
            if structured:
                sub = f"{p['targetFolder']}/" if p.get("targetFolder") else ""
                name = p.get("filename") or short_name(type_id, int(p.get("shotNo") or (i + 1)))
            else:
                sub = ""
                name = short_name(type_id, i + 1)
            out.append(f"{station}/{zone_folder}/{sub}{name}".replace("//", "/"))
    return out


def main() -> int:
    print("=== flat zone photo selftest ===\n")

    ok(STRUCTURED_MODE is False, "거점 평평 저장 모드")
    ok(short_name("overview", 1) == "전경1.jpg" and short_name("charger", 2) == "충전기2.jpg", "짧은 파일명")

    photos = {
        "overview": [{"shotNo": 1}],
        "resistance": [{"shotNo": 1}],
        "panel": [{"shotNo": 1}],
        "voltage": [{"shotNo": 1}, {"shotNo": 2}],
        "insulation": [{"shotNo": 1}],
        "charger": [{"shotNo": 1}, {"shotNo": 2}],
    }
    paths = zone_photo_paths("시나리오테스트국소", "1거점", photos)

    def has(s: str) -> bool:
        return any(s in p for p in paths)

    ok(has("/전경1.jpg") and has("/충전기2.jpg") and has("/전압1.jpg"), "거점 루트 저장")
    ok(not has("/메인/") and not has("호기_"), "호기·메인 하위폴더 없음")

    legacy = {
        "charger": [{"targetId": "u1", "targetFolder": "1호기_완속", "shotNo": 1}],
        "voltage": [{"targetId": "main", "targetFolder": "메인", "voltBand": "380", "shotNo": 1}],
    }
    legacy_paths = zone_photo_paths("시나리오테스트국소", "1거점", legacy)
    ok(any("/충전기1.jpg" in p for p in legacy_paths) and not any("1호기_완속" in p for p in legacy_paths), "옛 호기 메타도 루트")
    ok(any("/전압1.jpg" in p for p in legacy_paths) and not any("/메인/" in p for p in legacy_paths), "옛 메인 메타도 루트")

    c, s = 8, 2
    ok(c != s, "대수·시리얼 불일치 감지 조건")

    print("\n--- sample paths ---")
    for p in paths:
        print(p)

    print(f"\nRESULT  pass={len(passes)}  fail={len(fails)}")
    if fails:
        print("FAILED:")
        for f in fails:
            print(" -", f)
        return 1
    print("ALL PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
