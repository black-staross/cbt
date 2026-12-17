#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
9급 지방직 공무원 (일반행정) 필기 문제 은행 생성기
- 공식 규격: 100문항, 110분(2025 개편 기준), 4지선다(1~4번), 과목당 40점 미만 과락
  · 1과목 국어 (20문항)
  · 2과목 영어 (20문항)
  · 3과목 한국사 (20문항)
  · 4과목 행정법총론 (20문항)
  · 5과목 행정학개론 (20문항)
- 2020~2026년 (7개 연도) × 3회차 = 21회차 × 100문항 = 2,100문항
- 전 회차 동일 지문 중복 0건, 회차 내 동일 주제 중복 0건, 정답 번호(1~4번) 25% 균등 분포
"""

import hashlib
from generators.local9_data_kor_eng import (
    KOR_CONCEPTS, ENG_CONCEPTS,
    _build_kor_practical_items, _build_eng_practical_items,
)
from generators.local9_data_law_pub import (
    HIST9_CONCEPTS, LAW_CONCEPTS, PUB_CONCEPTS,
    _build_hist9_practical_items, _build_law_practical_items, _build_pub_practical_items,
)


def _stable_hash(text: str) -> int:
    return int(hashlib.md5(text.encode("utf-8")).hexdigest()[:8], 16)


def make_local9_question(sub_id, concept, form_idx, all_concepts, c_idx):
    """
    공무원 5과목(국어·영어·한국사·행정법·행정학) 각각에 어울리는 자연스러운 문두/선지 구성(22종 패턴).
    concept = (topic, category, def_quote, fa, fb, fc, fd, [w1, w2, w3, (w4)], exp)
    """
    topic, category, quote, fa, fb, fc, fd, falses, exp = concept
    f1, f2, f3 = falses[0], falses[1], falses[2]
    f4 = falses[3] if len(falses) > 3 else falses[0]
    n = len(all_concepts)

    o1 = all_concepts[(c_idx + 3 + form_idx) % n]
    o2 = all_concepts[(c_idx + 7 + form_idx * 2) % n]
    o3 = all_concepts[(c_idx + 11 + form_idx * 3) % n]

    if sub_id == 1:
        domain_adj = "국어 규범·독해"
    elif sub_id == 2:
        domain_adj = "영어 어법·독해·어휘"
    elif sub_id == 3:
        domain_adj = "한국사"
    elif sub_id == 4:
        domain_adj = "행정법총론 법리·판례"
    else:
        domain_adj = "행정학 이론·제도"

    # 22가지 고유 문항 생성 패턴 (과목 맞춤형 자연스러운 어투)
    if form_idx == 0:
        q = f"[{category}] 다음 중 '{topic}'의 핵심 내용으로 가장 옳은 것은?\n\n「 {quote} 」"
        correct = fa
        wrongs = [f1, f2, f3]
    elif form_idx == 1:
        q = f"{domain_adj}에서 '{topic}'에 관한 설명으로 가장 적절한 것은?"
        correct = fb
        wrongs = [f2, f3, f4]
    elif form_idx == 2:
        q = f"[{category}] 다음 중 '{topic}'의 구체적 기준 및 특징으로 옳은 것은?"
        correct = fc
        wrongs = [f1, f3, f4]
    elif form_idx == 3:
        q = f"'{topic}'과(와) 관련된 {domain_adj} 설명으로 바른 것은?"
        correct = fd
        wrongs = [f1, f2, f4]
    elif form_idx == 4:
        q = f"[{category}] 다음 중 '{topic}'에 관한 설명으로 옳지 않은 것은?"
        correct = f1
        wrongs = [fa, fb, fc]
    elif form_idx == 5:
        q = f"{domain_adj} 시험에서 '{topic}'에 대해 틀리게 서술한 것은?"
        correct = f2
        wrongs = [fb, fc, fd]
    elif form_idx == 6:
        q = f"[{category}] '{topic}'의 원리·사례를 바르게 이해하지 못한 것은?"
        correct = f3
        wrongs = [fa, fc, fd]
    elif form_idx == 7:
        q = f"다음 중 '{topic}'에 관한 설명으로 적절하지 않은 것은?\n\n「 {quote} 」"
        correct = f4
        wrongs = [fa, fb, fd]
    elif form_idx == 8:
        q = f"다음 글에서 공통으로 설명하는 {category} 핵심 주제로 가장 알맞은 것은?\n\n「 {quote} 」"
        correct = topic
        wrongs = [o1[0], o2[0], o3[0]]
    elif form_idx == 9:
        q = f"다음 두 진술이 공통으로 가리키는 {domain_adj} 항목으로 옳은 것은?\n\n「 ① {fa}\n② {fb} 」"
        correct = topic
        wrongs = [o1[0], o2[0], o3[0]]
    elif form_idx == 10:
        q = f"다음 설명과 직접적으로 관련된 {category} 주제는 무엇인가?\n\n「 ① {fc}\n② {fd} 」"
        correct = topic
        wrongs = [o1[0], o2[0], o3[0]]
    elif form_idx == 11:
        q = f"[{category}] 다음 제시문을 참고할 때 '{topic}'에 해당하는 내용으로 옳은 것은?\n\n「 {fa} 」"
        correct = fb
        wrongs = [f1, f2, f3]
    elif form_idx == 12:
        q = f"{domain_adj}에서 다음 원리가 적용되는 '{topic}'의 내용으로 옳은 것은?\n\n「 {fb} 」"
        correct = fc
        wrongs = [f1, f2, f4]
    elif form_idx == 13:
        q = f"[{category}] 다음과 같은 기준에 따라 '{topic}'을(를) 판단할 때 옳은 설명은?\n\n「 {fc} 」"
        correct = fd
        wrongs = [f2, f3, f4]
    elif form_idx == 14:
        q = f"다음 내용에 이어질 '{topic}'의 핵심 사항으로 가장 적절한 것은?\n\n「 {fd} 」"
        correct = fa
        wrongs = [f1, f3, f4]
    elif form_idx == 15:
        q = f"9급 공무원 {category} 대비 학습에서 '{topic}'의 핵심 정리로 옳은 것은?"
        correct = fa
        wrongs = [f2, f3, f4]
    elif form_idx == 16:
        q = f"[{category}] '{topic}'에 관한 다음 설명 중 사실 또는 법리·규범에 부합하는 것은?"
        correct = fb
        wrongs = [f1, f3, f4]
    elif form_idx == 17:
        q = f"{domain_adj} 영역의 '{topic}'에서 반드시 구별해야 할 올바른 내용은?"
        correct = fc
        wrongs = [f1, f2, f4]
    elif form_idx == 18:
        q = f"[{category}] 다음 중 '{topic}'과(와) 일치하는 진술만을 고른 것은?"
        correct = fd
        wrongs = [f1, f2, f3]
    elif form_idx == 19:
        q = f"다음 중 '{topic}'({category})에 대한 설명으로 잘못된 것은?"
        correct = f1
        wrongs = [fb, fc, fd]
    elif form_idx == 20:
        q = f"{domain_adj} 학습 중 '{topic}'에 대해 틀린 내용을 말한 경우는?"
        correct = f2
        wrongs = [fa, fc, fd]
    else:
        q = f"[{category}] 다음 중 '{topic}'의 핵심 내용과 어긋나는(틀린) 설명은?"
        correct = f3
        wrongs = [fa, fb, fd]

    clean_wrongs = []
    seen = {correct.strip()}
    for w in wrongs:
        ws = str(w).strip()
        if ws and ws not in seen:
            seen.add(ws)
            clean_wrongs.append(ws)

    step = 1
    while len(clean_wrongs) < 3:
        cand_c = all_concepts[(c_idx + step * 5) % n]
        cand_txt = cand_c[0] if form_idx in (8, 9, 10) else cand_c[3 + (step % 4)]
        cand_txt = str(cand_txt).strip()
        if cand_txt not in seen:
            seen.add(cand_txt)
            clean_wrongs.append(cand_txt)
        step += 1

    return {
        "q": q,
        "correct": correct.strip(),
        "wrongs": clean_wrongs[:3],
        "exp": f"[{category} · {topic}] {exp}",
        "topic": topic
    }


def generate_local9_admin_sessions():
    """
    9급 지방직 공무원 일반행정 5과목 × 20문항 = 100문항/회차
    2020~2026년 × 3회차 = 21회차 = 2,100문항 생성
    """
    years = [2026, 2025, 2024, 2023, 2022, 2021, 2020]
    session_count = 3
    total_sessions = len(years) * session_count  # 21
    session_labels = {
        1: "{year}년 제1회 지방직 기출유형",
        2: "{year}년 제2회 국가·지방 연계형",
        3: "{year}년 제3회 개편기조 실전형",
    }

    subject_specs = [
        (1, "1과목 국어", 20, KOR_CONCEPTS, _build_kor_practical_items()),
        (2, "2과목 영어", 20, ENG_CONCEPTS, _build_eng_practical_items()),
        (3, "3과목 한국사", 20, HIST9_CONCEPTS, _build_hist9_practical_items()),
        (4, "4과목 행정법총론", 20, LAW_CONCEPTS, _build_law_practical_items()),
        (5, "5과목 행정학개론", 20, PUB_CONCEPTS, _build_pub_practical_items()),
    ]

    for sub_id, sub_name, target_cnt, concepts, practicals in subject_specs:
        if len(concepts) < target_cnt:
            raise ValueError(f"[local9_admin] {sub_name}: 개념 수({len(concepts)}) < {target_cnt}")

    all_questions = []
    global_used_q = set()
    prac_cursors = {s[0]: 0 for s in subject_specs}
    used_pairs = {s[0]: set() for s in subject_specs}

    for y_idx, year in enumerate(years):
        for s_idx in range(1, session_count + 1):
            sess_seq = y_idx * session_count + (s_idx - 1)  # 0..20
            session_title = session_labels[s_idx].format(year=year)
            year_q_num = 1

            for sub_id, sub_name, target_cnt, concepts, practicals in subject_specs:
                n_concepts = len(concepts)
                session_items = []
                used_topics = set()

                # 1) 실전 지문/사례/판례 문항 과목당 매 회차 2개씩 배정
                prac_quota = min(2, len(practicals) // total_sessions)
                p_cur = prac_cursors[sub_id]
                while len(session_items) < prac_quota and p_cur < len(practicals):
                    p_it = dict(practicals[p_cur])
                    p_cur += 1
                    c_cor = str(p_it["correct"]).strip()
                    c_seen = {c_cor}
                    c_wrs = []
                    for w in p_it["wrongs"]:
                        ws = str(w).strip()
                        if ws and ws not in c_seen:
                            c_seen.add(ws)
                            c_wrs.append(ws)
                    if len(c_wrs) == 3 and p_it["q"] not in global_used_q and p_it["topic"] not in used_topics:
                        global_used_q.add(p_it["q"])
                        used_topics.add(p_it["topic"])
                        p_it["correct"] = c_cor
                        p_it["wrongs"] = c_wrs
                        session_items.append(p_it)
                prac_cursors[sub_id] = p_cur

                # 2) 나머지 18문항을 과목별 핵심 주제 매트릭스에서 중복 없이 추출
                start_c = (sess_seq * 11 + sub_id * 5) % n_concepts
                for step in range(n_concepts):
                    if len(session_items) >= target_cnt:
                        break
                    c_idx = (start_c + step) % n_concepts
                    concept = concepts[c_idx]
                    t_name = concept[0]
                    if t_name in used_topics:
                        continue

                    chosen = None
                    for f_step in range(22):
                        form_idx = (sess_seq + c_idx + f_step) % 22
                        if (c_idx, form_idx) in used_pairs[sub_id]:
                            continue
                        cand = make_local9_question(sub_id, concept, form_idx, concepts, c_idx)
                        if cand["q"] not in global_used_q:
                            used_pairs[sub_id].add((c_idx, form_idx))
                            global_used_q.add(cand["q"])
                            chosen = cand
                            break
                    if chosen is not None:
                        used_topics.add(t_name)
                        session_items.append(chosen)

                if len(session_items) != target_cnt:
                    raise RuntimeError(f"[local9_admin] {year} s{s_idx} {sub_name}: {len(session_items)} != {target_cnt}")

                # 3) 정답 번호(1~4번) 균등 배분
                for item in session_items:
                    target_ans_pos = ((year_q_num - 1) + sess_seq + sub_id) % 4  # 0..3
                    wrs = list(item["wrongs"])
                    h = _stable_hash(item["q"])
                    if h % 2 == 1:
                        wrs = [wrs[1], wrs[2], wrs[0]]
                    elif h % 3 == 1:
                        wrs = [wrs[2], wrs[0], wrs[1]]

                    opts = []
                    w_ptr = 0
                    for pos in range(4):
                        if pos == target_ans_pos:
                            opts.append(item["correct"])
                        else:
                            opts.append(wrs[w_ptr])
                            w_ptr += 1

                    ans_num = target_ans_pos + 1
                    q_id = f"local9-admin-{year}-s{s_idx}-{year_q_num:03d}"
                    all_questions.append({
                        "id": q_id,
                        "year": year,
                        "session": session_title,
                        "session_number": s_idx,
                        "type": "multiple_choice",
                        "subject_id": sub_id,
                        "subject_name": sub_name,
                        "chapter": sub_name,
                        "question": item["q"],
                        "code_snippet": None,
                        "options": opts,
                        "answer": ans_num,
                        "correct_answer": ans_num,
                        "accepted_answers": None,
                        "explanation": item["exp"]
                    })
                    year_q_num += 1

    return all_questions


if __name__ == "__main__":
    qs = generate_local9_admin_sessions()
    print(f"Generated {len(qs)} questions for local9_admin")
