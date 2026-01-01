import React, { useState } from 'react'
import Step1Basic from './form/step/Step1Basic'
import Step2Address from './form/step/Step2Address'
import Step4Preview from './form/step/Step4Preview'
import { Step3Upload } from './form/step/Step3Upload'


function MultiStepForm() {
    const [step, setStep] = useState<number>(1)

    const next = ():void => {
        setStep(prev => prev + 1)
    }

    const prev = ():void => {
        setStep(prev => prev - 1)
    }

    return (
        <div className="max-w-lg mx-auto p-6 border rounded-xl shadow">
            {step === 1 && <Step1Basic next={next} />}
            {step === 2 && <Step2Address next={next} prev={prev} />}
            {step === 3 && <Step3Upload next={next} prev={prev} />}
            {step === 4 && <Step4Preview prev={prev} />}
        </div>
    )
}

export default MultiStepForm