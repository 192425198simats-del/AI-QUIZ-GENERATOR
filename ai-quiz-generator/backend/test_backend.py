"""
Quick backend test script
Run this to verify the backend is working correctly
"""
import requests
import json

BASE_URL = 'http://127.0.0.1:5000/api'

def test_backend():
    print("🧪 Testing AI Quiz Generator Backend\n")
    print("=" * 50)
    
    # Test 1: Generate quiz from text
    print("\n1️⃣ Testing quiz generation...")
    test_text = """
    The human heart is a muscular organ that pumps blood throughout the body.
    It has four chambers: two atria and two ventricles. The heart beats about
    60-100 times per minute at rest. Blood carries oxygen and nutrients to cells
    and removes waste products. The circulatory system includes the heart, blood
    vessels, and blood.
    """
    
    try:
        response = requests.post(
            f'{BASE_URL}/generate_quiz',
            json={
                'text': test_text,
                'difficulty': 'Medium',
                'max_q': 5,
                'topic': 'Human Anatomy'
            },
            timeout=120
        )
        
        if response.status_code == 200:
            quiz = response.json()
            print(f"✅ Quiz generated successfully!")
            print(f"   Topic: {quiz.get('topic')}")
            print(f"   Difficulty: {quiz.get('difficulty')}")
            print(f"   Questions: {len(quiz.get('questions', []))}")
            
            # Show first question
            if quiz.get('questions'):
                q = quiz['questions'][0]
                print(f"\n   Sample Question:")
                print(f"   Type: {q.get('type')}")
                print(f"   Q: {q.get('question')}")
                print(f"   A: {q.get('answer')}")
            
            # Test 2: Evaluate answers
            print("\n2️⃣ Testing evaluation...")
            answers = {str(i): quiz['questions'][i]['answer'] for i in range(len(quiz['questions']))}
            
            eval_response = requests.post(
                f'{BASE_URL}/evaluate',
                json={'quiz': quiz, 'answers': answers},
                timeout=30
            )
            
            if eval_response.status_code == 200:
                results = eval_response.json()
                print(f"✅ Evaluation successful!")
                print(f"   Score: {results['score']}/{results['total']} ({results['percent']}%)")
            else:
                print(f"❌ Evaluation failed: {eval_response.status_code}")
        else:
            print(f"❌ Quiz generation failed: {response.status_code}")
            print(f"   Error: {response.text}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Connection error! Is the backend running on http://127.0.0.1:5000?")
    except requests.exceptions.Timeout:
        print("❌ Request timeout! The AI model might be downloading (first run takes longer)")
    except Exception as e:
        print(f"❌ Error: {str(e)}")
    
    print("\n" + "=" * 50)
    print("✅ Backend test complete!")

if __name__ == '__main__':
    test_backend()
