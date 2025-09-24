class AcappellaWheel {
    constructor() {
        this.withoutMezzo = {
            Soprano: ['Emma', 'Ren', 'Jenna', 'Ziyan', 'Gloria', 'Angelina'],
            Alto: ['Michelle', 'Freya', 'Fusang', 'Luna', 'Shengyi', 'Yuqi'],
            Tenor: ['Aaron', 'Harliy', 'David', 'Yichen', 'Ziming'],
            Bass: ['Hans', 'Vincent', 'Edison', 'Shiqiu']
        };
        
        this.withMezzo = {
            Soprano: [],
            Mezzo: [],
            Alto: [],
            Tenor: [],
            Bass: []
        };
        
        this.currentMode = 'withoutMezzo';
        this.selectedMembers = {};
        this.wheels = {};
        
        this.initializeEventListeners();
        this.generateWheels();
    }
    
    initializeEventListeners() {
        document.getElementById('withoutMezzo').addEventListener('click', () => {
            this.switchMode('withoutMezzo');
        });
        
        document.getElementById('withMezzo').addEventListener('click', () => {
            this.switchMode('withMezzo');
        });
        
        document.getElementById('spinAll').addEventListener('click', () => {
            this.spinAllWheels();
        });
        
        document.getElementById('reset').addEventListener('click', () => {
            this.reset();
        });
    }
    
    switchMode(mode) {
        this.currentMode = mode;
        
        // Update button states
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(mode).classList.add('active');
        
        // Clear selections and regenerate wheels
        this.selectedMembers = {};
        this.generateWheels();
        this.updateResults();
    }
    
    generateWheels() {
        const container = document.getElementById('wheelContainer');
        container.innerHTML = '';
        
        const parts = this.currentMode === 'withoutMezzo' ? 
            Object.keys(this.withoutMezzo) : 
            Object.keys(this.withMezzo);
        
        parts.forEach(part => {
            const members = this.currentMode === 'withoutMezzo' ? 
                this.withoutMezzo[part] : 
                this.withMezzo[part];
            
            if (members.length === 0) return;
            
            const wheelSection = document.createElement('div');
            wheelSection.className = 'wheel-section';
            wheelSection.innerHTML = `
                <div class="part-title">${part}</div>
                <div class="wheel" id="wheel-${part}">
                    <div class="wheel-pointer"></div>
                </div>
                <button class="spin-btn" onclick="acappellaWheel.spinWheel('${part}')">Spin ${part}</button>
            `;
            
            container.appendChild(wheelSection);
            this.createWheel(part, members);
        });
    }
    
    createWheel(part, members) {
        const wheel = document.getElementById(`wheel-${part}`);
        wheel.innerHTML = '<div class="wheel-pointer"></div>';
        
        const availableMembers = members.filter(member => 
            !this.selectedMembers[part] || this.selectedMembers[part] !== member
        );
        
        if (availableMembers.length === 0) {
            wheel.innerHTML += '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #666;">No members left</div>';
            return;
        }
        
        const anglePerSegment = 360 / availableMembers.length;
        
        availableMembers.forEach((member, index) => {
            const segment = document.createElement('div');
            segment.className = 'wheel-segment';
            segment.textContent = member;
            segment.style.transform = `rotate(${index * anglePerSegment}deg)`;
            segment.style.clipPath = `polygon(0 0, 100% 0, 50% 100%)`;
            wheel.appendChild(segment);
        });
        
        this.wheels[part] = {
            element: wheel,
            members: availableMembers,
            anglePerSegment: anglePerSegment
        };
    }
    
    spinWheel(part) {
        const wheelData = this.wheels[part];
        if (!wheelData || wheelData.members.length === 0) return;
        
        const wheel = wheelData.element;
        const randomAngle = Math.random() * 360 + 1800; // 5+ full rotations
        const finalAngle = randomAngle % 360;
        
        // Calculate which segment is selected
        const segmentIndex = Math.floor((360 - finalAngle) / wheelData.anglePerSegment);
        const selectedMember = wheelData.members[segmentIndex % wheelData.members.length];
        
        wheel.style.transform = `rotate(${randomAngle}deg)`;
        
        // Disable spinning during animation
        wheel.style.pointerEvents = 'none';
        
        setTimeout(() => {
            this.selectMember(part, selectedMember);
            wheel.style.pointerEvents = 'auto';
        }, 3000);
    }
    
    spinAllWheels() {
        Object.keys(this.wheels).forEach(part => {
            this.spinWheel(part);
        });
    }
    
    selectMember(part, member) {
        this.selectedMembers[part] = member;
        this.updateResults();
        this.createWheel(part, this.currentMode === 'withoutMezzo' ? 
            this.withoutMezzo[part] : 
            this.withMezzo[part]);
    }
    
    updateResults() {
        const resultsContainer = document.getElementById('selectedMembers');
        resultsContainer.innerHTML = '';
        
        Object.entries(this.selectedMembers).forEach(([part, member]) => {
            const memberDiv = document.createElement('div');
            memberDiv.className = 'selected-member';
            memberDiv.innerHTML = `<strong>${part}:</strong> ${member}`;
            resultsContainer.appendChild(memberDiv);
        });
    }
    
    reset() {
        this.selectedMembers = {};
        this.updateResults();
        this.generateWheels();
    }
}

// Initialize the application
const acappellaWheel = new AcappellaWheel();
