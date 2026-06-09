import os
import sys
import time

def print_progress_bar(iteration, total, prefix='', suffix='', length=30, fill='█'):
    percent = f"{100 * (iteration / float(total)):.1f}"
    filled_length = int(length * iteration // total)
    bar = fill * filled_length + '-' * (length - filled_length)
    sys.stdout.write(f'\r{prefix} |{bar}| {percent}% {suffix}')
    sys.stdout.flush()

def run_agent_matrix():
    runtime_env = os.getenv("CNMAD_ENV", "Local-Dev-Sandbox")
    severity_target = os.getenv("SECURITY_SEVERITY_LEVEL", "LOW").upper()
    
    # --- VISUAL DASHBOARD HEADER ---
    print("\n" + "═"*60)
    print(f" 🛡️  FOUNDRY IQ SECURITY MATRIX INTERFACE -- RUNTiME ENGINE")
    print("═"*60)
    print(f" [ CLUSTER LAYER ]   {runtime_env}")
    print(f" [ ALERT VECTOR  ]   {f'🚨 {severity_target}' if severity_target == 'CRITICAL' else f'🟢 {severity_target}'}")
    print(f" [ CORE ENGINE   ]   FoundryIQReasoningEngine v1.0.4")
    print(f" [ STATUS LOG    ]   Initializing environment hooks...")
    print("═"*60 + "\n")
    time.sleep(0.8)

    print("📡 Booting runtime abstraction containers...")
    for i in range(1, 4):
        time.sleep(0.4)
        print_progress_bar(i, 3, prefix='    Optimizing Node Cluster:', suffix='Complete', length=25)
    print("\n\n⚙️  Evaluating perimeter state metrics...")
    time.sleep(0.6)

    if severity_target == "CRITICAL":
        print("\n" + "✕"*60)
        print(" 🛑 THREAT WARNING: HIGH-RISK INFRASTRUCTURE INTRUSION")
        print("✕"*60)
        print(" -> MODE SHIFT: Activating Multi-Stage Deep Reasoning Core...")
        time.sleep(0.5)
        
        # Simulating Multi-Step Trace layers with active visual tracking
        layers = ["Context Isolation Sweep", "Vector Behavioral Fingerprint", "Containment Border Lock"]
        for idx, layer in enumerate(layers):
            print(f"\n🧠 [TRACE STAGE {idx+1}/3] {layer}...")
            for step in range(1, 11):
                time.sleep(0.12)
                print_progress_bar(step, 10, prefix='    Analyzing Vector Buffer:', suffix='Done', length=30)
            print(f" \n    ↳ Verification state: SECURE")
        
        print("\n" + "═"*60)
        print(" ✅ SUCCESS: Threat container successfully neutralized via sandbox.")
        print("═"*60)
    else:
        print("\n" + "═"*60)
        print(" 🟢 STATE STATUS: Systems nominal. No active intrusion signature.")
        print(" -> MODE SHIFT: Executing lightweight pass-through sweep...")
        time.sleep(0.5)
        
        for step in range(1, 11):
            time.sleep(0.08)
            print_progress_bar(step, 10, prefix='    Flushing System Logs:', suffix='Flushed', length=30)
            
        print("\n" + "═"*60)
        print(" ✅ SUCCESS: Lightweight telemetry verification sweep complete.")
        print("═"*60)

if __name__ == "__main__":
    run_agent_matrix()