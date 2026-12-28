  CREATE TABLE users (
      user_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(20) NOT NULL
          CHECK (role IN ('admin', 'doctor', 'patient')),
      phone VARCHAR(20),
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
  );


  CREATE TABLE departments (
      department_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      department_name VARCHAR(100) NOT NULL UNIQUE,
      description TEXT,
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
  );


  CREATE TABLE doctors (
      doctor_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      user_id BIGINT NOT NULL UNIQUE,
      department_id BIGINT,
      specialization VARCHAR(100),
      qualification VARCHAR(150),
      experience_years INTEGER DEFAULT 0,
      consultation_fee NUMERIC(10,2) DEFAULT 0,
      CONSTRAINT fk_doctor_user
          FOREIGN KEY (user_id) REFERENCES users(user_id),
      CONSTRAINT fk_doctor_department
          FOREIGN KEY (department_id) REFERENCES departments(department_id),
      CONSTRAINT check_experience
          CHECK (experience_years >= 0),
      CONSTRAINT check_consultation_fee
          CHECK (consultation_fee >= 0)
  );




  CREATE TABLE patients (
      patient_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      user_id BIGINT NOT NULL UNIQUE,
      date_of_birth DATE,
      gender VARCHAR(20),
      blood_group VARCHAR(5),
      address TEXT,
      emergency_contact VARCHAR(20),
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_patient_user
          FOREIGN KEY (user_id) REFERENCES users(user_id),
      CONSTRAINT check_patient_gender
          CHECK (gender IS NULL OR gender IN ('male', 'female', 'other'))
  );




  CREATE TABLE doctor_schedules (
      schedule_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      doctor_id BIGINT NOT NULL,
      available_date DATE NOT NULL,
      start_time TIME NOT NULL,
      end_time TIME NOT NULL,
      is_available BOOLEAN DEFAULT TRUE,
      CONSTRAINT fk_schedule_doctor
          FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id),
      CONSTRAINT check_schedule_time
          CHECK (end_time > start_time)
  );




  CREATE TABLE appointments (
      appointment_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      patient_id BIGINT NOT NULL,
      doctor_id BIGINT NOT NULL,
      schedule_id BIGINT NOT NULL,
      appointment_date DATE NOT NULL,
      appointment_time TIME NOT NULL,
      status VARCHAR(20) DEFAULT 'booked'
          CHECK (status IN ('booked', 'cancelled', 'completed')),
      reason TEXT,
      booked_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_appointment_patient
          FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
      CONSTRAINT fk_appointment_doctor
          FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id),
      CONSTRAINT fk_appointment_schedule
          FOREIGN KEY (schedule_id) REFERENCES doctor_schedules(schedule_id)
  );



  CREATE TABLE payments (
      payment_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      appointment_id BIGINT NOT NULL,
      patient_id BIGINT NOT NULL,
      amount NUMERIC(10,2) NOT NULL,
      payment_method VARCHAR(30),
      payment_status VARCHAR(20) DEFAULT 'pending'
          CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
      transaction_id VARCHAR(150) UNIQUE,
      payment_date TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_payment_appointment
          FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id),
      CONSTRAINT fk_payment_patient
          FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
      CONSTRAINT check_payment_amount
          CHECK (amount >= 0)
  );




