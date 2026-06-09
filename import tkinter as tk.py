import tkinter as tk
from tkinter import messagebox
import sys
import io

# Initialize main TAH component window
root = tk.Tk()
root.title("TAH SYSTEM: CODE-DROP CORE v1.0")
root.geometry("800x500")
root.configure(bg="#1e1e1e") # Deep dark mode palette

# Pre-loaded Real-World Telemetry Data File Link
tah_stats = {
    "smoke_free_streak": 115,
    "morning_pushups": 46,
    "porsche_mode": "manual"
}

# --- FUNCTIONS ---
def execute_logic():
    """Captures the text from the canvas editor and executes it inside the local TAH dataset environment."""
    raw_code = code_input.get("1.0", tk.END)
    
    # Redirect system output to print directly inside our interface console frame
    old_stdout = sys.stdout
    redirected_output = io.StringIO()
    sys.stdout = redirected_output
    
    try:
        # Inject our live dictionary into the execution scope so your code recognizes 'tah_stats'
        local_scope = {"tah_stats": tah_stats}
        exec(raw_code, {}, local_scope)
        
        # Clear console panel and print out the result
        terminal_output.config(state=tk.NORMAL)
        terminal_output.delete("1.0", tk.END)
        terminal_output.insert(tk.END, redirected_output.getvalue())
        terminal_output.config(state=tk.DISABLED)
    except Exception as e:
        # Catch and route programming errors straight to the visible console window
        terminal_output.config(state=tk.NORMAL)
        terminal_output.delete("1.0", tk.END)
        terminal_output.insert(tk.END, f"SYSTEM_ERROR:\n{str(e)}")
        terminal_output.config(state=tk.DISABLED)
    finally:
        sys.stdout = old_stdout

# --- INTERFACE LAYOUT GRID ---
# Input Section Layout (Left Pane)
input_frame = tk.Frame(root, bg="#1e1e1e")
input_frame.place(relx=0.02, rely=0.05, relwidth=0.46, relheight=0.8)

lbl_input = tk.Label(input_frame, text="CODE_DROP_INJECTOR (Python)", bg="#1e1e1e", fg="#39ff14", font=("Courier", 10, "bold"))
lbl_input.pack(anchor="w")

code_input = tk.Text(input_frame, bg="#2d2d2d", fg="#ffffff", insertbackground="white", font=("Courier", 11), undo=True)
code_input.pack(fill=tk.BOTH, expand=True)

# Pre-populate with a working diagnostic loop template
starter_template = """# Welcome to the TAH Repository Sandbox!
# Access your metrics using the 'tah_stats' dict.

print("Checking biological telemetry...")
pushups = tah_stats['morning_pushups']
print(f"Current morning push-up metric: {pushups}")

if pushups > 45:
    print("STATUS: CORE ENERGY BREAKING RECORDS.")
"""
code_input.insert("1.0", starter_template)

# Output Section Layout (Right Pane)
output_frame = tk.Frame(root, bg="#1e1e1e")
output_frame.place(relx=0.52, rely=0.05, relwidth=0.46, relheight=0.8)

lbl_output = tk.Label(output_frame, text="ACTIVE_CONSOLE_FEED", bg="#1e1e1e", fg="#00ffff", font=("Courier", 10, "bold"))
lbl_output.pack(anchor="w")

terminal_output = tk.Text(output_frame, bg="#0f0f0f", fg="#39ff14", font=("Courier", 11), state=tk.DISABLED)
terminal_output.pack(fill=tk.BOTH, expand=True)

# Master Action Trigger Control (Bottom Strip)
btn_execute = tk.Button(root, text="EXECUTE_LOGIC", bg="#39ff14", fg="#000000", font=("Courier", 12, "bold"), command=execute_logic, activebackground="#1e1e1e", activeforeground="#39ff14")
btn_execute.place(relx=0.02, rely=0.88, relwidth=0.96, relheight=0.08)

# Spin up main process frame loop
root.mainloop()